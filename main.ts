import { mkdirSync, writeFileSync } from "node:fs";
const lines = [
  "No equipment; stop if pain/dizzy - gentle range only. Sit tall, feet flat. 20-20-20: gaze 6m away 20s.",
  "Mon 10:30 (4m): ear-to-shoulder 20s/side; shoulder rolls x8, chest opener 30s; 20-20-20; 6 breaths in 4/out 6.",
  "Tue 14:00 (4m): calf raises x12 holding desk; seated twist 30s/side; far gaze 20s x3; reset feet/hips/chin, 6 breaths.",
  "Wed 11:00 (5m): wrist circles x8, palm-press 20s/side; hip-flexor stretch holding desk 30s/side; palms over closed eyes 60s, no pressure; in 4/out 6 x6.",
  "Thu 15:00 (4m): chin tucks x8; blade squeezes 5s x6; side bend 20s/side; eyes closed 30s; 6 breaths, shoulders drop on exhale.",
  "Fri 10:30 (5m): march in place 60s; heel-dig hamstring stretch 30s/side; chest opener 30s; 20-20-20; reset posture, 6 breaths.",
  "Sat 12:00 (4m): ankle circles x8/side; seated figure-4 30s/side; ear-to-shoulder 20s/side; far gaze 60s; in 4/out 6 x6.",
  "Sun 16:00 (5m): shoulder rolls x8; twist + calf stretch 30s/side; palms over closed eyes 60s; 8 slow breaths; note what helped.",
];
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n", "utf8");
