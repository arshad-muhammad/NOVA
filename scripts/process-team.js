import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";
import ffmpegInstaller from "@ffmpeg-installer/ffmpeg";

dotenv.config();

// Ensure Cloudinary is configured
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (!cloudName || !apiKey || !apiSecret) {
  console.error("Error: Cloudinary environment variables are missing in .env!");
  process.exit(1);
}

cloudinary.config({
  cloud_name: cloudName,
  api_key: apiKey,
  api_secret: apiSecret,
});

const teamJsonPath = "public/team-members/team-combined-sh-mtc.json";
const mtcPicturesDir = "public/team-members/MTC/MTC Council Pictures";
const tempFramesDir = "public/frames/team";
const bgVideoPath = "public/team-bg.mp4";

// 1-to-1 Mapping from JSON MTC member ID to their extracted zip file names
const mtcFileMapping = {
  "MTC001": "1. Ameiya Wankhede.jpeg",
  "MTC002": "2. Sri Hari Sai.jpeg",
  "MTC003": "3. Shahna Shajahan.jpg",
  "MTC004": "4. Jahnavi Angiras.jpg",
  "MTC005": "5. Chhavi.jpeg",
  "MTC006": "6. Aminta Thomas.jpeg",
  "MTC007": "7. Sachin Premkumar.jpeg",
  "MTC008": "8. Manogna Raju.jpeg",
  "MTC009": "9. Shaurya Srivastava.JPG",
  "MTC010": "10. Nirenjena Venkatesan.jpg",
  "MTC011": "11. Aravind Renjith.jpeg",
};

async function processAll() {
  try {
    console.log("=== Starting Team Data & Media Processing ===");

    // Read combined JSON file
    if (!fs.existsSync(teamJsonPath)) {
      throw new Error(`Team JSON file not found at ${teamJsonPath}`);
    }
    const teamJson = JSON.parse(fs.readFileSync(teamJsonPath, "utf8"));

    // --- PART 1: Rename and Upload MTC Council Pictures ---
    console.log("\n--- Part 1: Processing MTC Council Images ---");
    for (const [memberId, fileName] of Object.entries(mtcFileMapping)) {
      const member = teamJson[memberId];
      if (!member) {
        console.warn(`Warning: Member ${memberId} not found in JSON.`);
        continue;
      }

      const srcFilePath = path.join(mtcPicturesDir, fileName);
      if (!fs.existsSync(srcFilePath)) {
        throw new Error(`Source image not found: ${srcFilePath}`);
      }

      // Rename the file locally to the clean member name
      const ext = path.extname(fileName);
      const cleanName = member.name.trim();
      const destFileName = `${cleanName}${ext}`;
      const destFilePath = path.join("public/team-members/MTC", destFileName);

      fs.copyFileSync(srcFilePath, destFilePath);
      console.log(`Prepared local file: ${destFilePath}`);

      // Upload to Cloudinary with clean name as public_id
      const publicId = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "_");
      console.log(`Uploading ${cleanName} image to Cloudinary...`);
      const uploadResult = await cloudinary.uploader.upload(destFilePath, {
        folder: "nova/team-members",
        public_id: publicId,
        overwrite: true,
        resource_type: "image",
      });

      console.log(`Uploaded! URL: ${uploadResult.secure_url}`);
      // Save URL back to member object
      member.image = uploadResult.secure_url;
    }

    // Save updated JSON file
    fs.writeFileSync(teamJsonPath, JSON.stringify(teamJson, null, 2));
    console.log(`Successfully updated JSON file with Cloudinary URLs.`);

    // --- PART 2: Extract Video Frames ---
    console.log("\n--- Part 2: Extracting Frames from background video ---");
    if (!fs.existsSync(bgVideoPath)) {
      throw new Error(`Background video not found at ${bgVideoPath}`);
    }

    // Create temp frames folder
    fs.mkdirSync(tempFramesDir, { recursive: true });

    // Extract 80 frames using local ffmpeg executable
    const ffmpegPath = ffmpegInstaller.path;
    console.log(`FFmpeg path: ${ffmpegPath}`);
    
    // Command to extract exactly 80 frames spread evenly across the 10-second video
    // Duration is 10.01 seconds, so fps = 80 / 10.01 = 7.992
    const ffmpegCmd = `"${ffmpegPath}" -i "${bgVideoPath}" -vf "fps=80/10.01" -vframes 80 -y "${tempFramesDir}/frame_%03d.jpg"`;
    console.log(`Running FFmpeg command: ${ffmpegCmd}`);
    execSync(ffmpegCmd, { stdio: "inherit" });

    // Validate that we got 80 frames
    const extractedFiles = fs.readdirSync(tempFramesDir).filter(f => f.endsWith(".jpg"));
    console.log(`Successfully extracted ${extractedFiles.length} frames.`);

    // --- PART 3: Upload Video Frames to Cloudinary ---
    console.log("\n--- Part 3: Uploading Video Frames to Cloudinary ---");
    const frameUrls = [];
    
    // Upload each frame sequentially
    for (let i = 1; i <= 80; i++) {
      const frameNumStr = i.toString().padStart(3, "0");
      const localFramePath = path.join(tempFramesDir, `frame_${frameNumStr}.jpg`);
      
      if (!fs.existsSync(localFramePath)) {
        console.warn(`Frame ${localFramePath} does not exist. Skipping.`);
        continue;
      }

      console.log(`Uploading frame ${i}/80 to Cloudinary...`);
      const uploadResult = await cloudinary.uploader.upload(localFramePath, {
        folder: "nova/team-frames",
        public_id: `frame_${frameNumStr}`,
        overwrite: true,
        resource_type: "image",
      });

      frameUrls.push(uploadResult.secure_url);
    }
    console.log(`Finished uploading all ${frameUrls.length} frames.`);

    // --- PART 4: Generate static TS constants ---
    console.log("\n--- Part 4: Generating TypeScript Constants ---");
    
    // Map members object to array structure for TeamMember interface
    const teamMembers = Object.entries(teamJson).map(([key, m]) => {
      const org = m.team.toLowerCase();
      const nameClean = m.name.trim();
      
      // Generate standard slug ID
      const id = nameClean.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      
      // Determine status based on role
      let status = "ACTIVE";
      const roleLower = m.role.toLowerCase();
      if (
        roleLower.includes("founder") || 
        roleLower.includes("director") || 
        roleLower.includes("chair") || 
        roleLower.includes("president") || 
        roleLower.includes("lead")
      ) {
        status = "LEAD";
      } else if (
        roleLower.includes("head") || 
        roleLower.includes("secretary") || 
        roleLower.includes("coordinator")
      ) {
        status = "CORE";
      }
      
      const securityLevel = status === "LEAD" ? "LEVEL 5 (SYSOP)" : (status === "CORE" ? "LEVEL 4" : "LEVEL 3");
      const orgName = org === "sh" ? "KVGCE Sphere Hive" : "Microsoft Tech Club BITS Dubai";
      const tagline = org === "sh" 
        ? "ROOT LAYER // EXECUTION PROTOCOL" 
        : "COORDINATION NODE // GLOBAL BROADCAST";
      
      return {
        id,
        name: nameClean,
        role: m.role,
        org,
        orgName,
        memberId: m.memberId,
        status,
        securityLevel,
        tagline,
        joined: "AUG 2026",
        image: m.image,
        imagePosition: m.imagePosition || "center",
        order: m.order,
      };
    });

    // Separate and sort SH and MTC members by order
    const shMembers = teamMembers.filter(m => m.org === "sh").sort((a, b) => a.order - b.order);
    const mtcMembers = teamMembers.filter(m => m.org === "mtc").sort((a, b) => a.order - b.order);

    // Interleave: 2 SH, then 2 MTC, etc.
    const interleavedMembers = [];
    let shIdx = 0;
    let mtcIdx = 0;

    while (shIdx < shMembers.length || mtcIdx < mtcMembers.length) {
      for (let i = 0; i < 2 && shIdx < shMembers.length; i++) {
        interleavedMembers.push(shMembers[shIdx++]);
      }
      for (let i = 0; i < 2 && mtcIdx < mtcMembers.length; i++) {
        interleavedMembers.push(mtcMembers[mtcIdx++]);
      }
    }

    // Write team members TS file
    const teamTsPath = "src/constants/team.ts";
    const teamTsContent = `export interface TeamMember {
  id: string;
  name: string;
  role: string;
  org: "sh" | "mtc";
  orgName: string;
  memberId: string;
  status: "ACTIVE" | "CORE" | "LEAD" | "OFFICER";
  securityLevel: string;
  tagline: string;
  joined: string;
  image: string;
  imagePosition: string;
  order: number;
}

export const TEAM_MEMBERS: TeamMember[] = ${JSON.stringify(interleavedMembers, null, 2)};
`;
    fs.writeFileSync(teamTsPath, teamTsContent);
    console.log(`Generated team constants file at ${teamTsPath}`);

    // Write team frames TS file
    const teamFramesTsPath = "src/constants/teamFrames.ts";
    const teamFramesTsContent = `// Pre-rendered team page background frames uploaded to Cloudinary
export const teamFrames: string[] = ${JSON.stringify(frameUrls, null, 2)};
`;
    fs.writeFileSync(teamFramesTsPath, teamFramesTsContent);
    console.log(`Generated team frames constants file at ${teamFramesTsPath}`);

    console.log("\n=== Processing Complete Successfully! ===");
  } catch (error) {
    console.error("Processing failed with error:", error);
    process.exit(1);
  }
}

processAll();
