# IoT meets AI photo edits — 10 November 2026

**Planning status, 28 November 2026:** supplied photo work and the Community page review are complete. The five selected IoT photographs are retained across the opening and gallery; the approved original close-up remains and the blur workflow below is historical. Final mobile-layout verification is recorded in the [Community completion notes](COMMUNITY.md#completion-audit--28-november-2026); remaining Safari text-only enlargement, screen-reader and physical-device coverage belongs to site-wide QA. “Live gallery” below means the local page, not a verified deployment.

**Superseded later on 10 November (and cleaned up 30 November):** Hamza found the blur visually out of place and suggested keeping an original photo. The live gallery uses the unchanged first close-up, `site/images/technology-events/iot-meets-ai-personal.jpg` (1728 × 1152), and omits the similar second shot. The two unused blurred PNG derivatives (`iot-meets-ai-01-blurred.png` and `iot-meets-ai-02-blurred.png`) were deleted during the 30 November deployment-readiness cleanup. The following records the earlier editing workflow only.

Mode: built-in ImageGen, reference-image edit (precise-object-edit), one request per photograph. The user selected the four source photos, described himself as wearing black, and requested blurring the person beside him. The foreground person on the left in a brown jacket was the blur target in photos 1 and 2; the foreground person on the right in a charcoal hoodie and blue lanyard was left visible. No identity was inferred through facial recognition.

Inputs: temporary originals `/tmp/iot-selected-1.jpg` and `/tmp/iot-selected-2.jpg`, each 1728 × 1152. Originals are not copied into the repository or public build. The generator returned 1536 × 1024 PNG images with the complete 3:2 composition. These are AI-assisted edited derivatives, not pixel-identical originals outside the blur. Visual review confirmed the target faces are obscured and the intended subject remains visible; small rendering differences, including in watermark lettering, are present. Do not describe the output as an exact, lossless Gaussian-mask operation.

Saved outputs:
- `site/images/technology-events/iot-meets-ai-01-blurred.png`
- `site/images/technology-events/iot-meets-ai-02-blurred.png`

The other two selected photos are unchanged JPEGs. All gallery full-file links use the displayed local asset, so neither personal-photo link exposes a repository copy of an unblurred original. The publicly available Facebook source album remains an external reader resource.

## Prompt set

### Photo 1

Use case: precise-object-edit. Edit the attached original IoT meets AI event photograph 1. Apply a strong privacy Gaussian blur ONLY over the complete face of the foreground person on the LEFT wearing a brown jacket and black glasses. Cover the face from hairline/forehead through chin including eyes, glasses, nose, mouth and beard so facial features are not recognizable. Feather the blur boundary slightly. Preserve the foreground person on the RIGHT in the dark charcoal hoodie and blue lanyard completely unchanged, including face, glasses, hair, pose and clothing. Preserve every other part of the original photograph: full 3:2 frame, colors, background people, hands, clothing, and exact IEEE SUP'COM watermark lower left. No cropping, retouching, beautification, regenerated features, new text or changes beyond the left person's face blur. Keep original dimensions 1728x1152 if supported. This is a privacy redaction of an existing photo, not a new photograph.

### Photo 2

Use case: precise-object-edit. Edit the attached original IoT meets AI event photograph 2. Apply a strong privacy Gaussian blur ONLY over the complete face of the foreground person on the LEFT wearing a brown jacket and black glasses. Cover the face from hairline/forehead through chin including eyes, glasses, nose, mouth and beard so facial features are not recognizable. Feather the blur boundary slightly. Preserve the foreground person on the RIGHT in the dark charcoal hoodie and blue lanyard completely unchanged, including face, glasses, hair, pose and clothing. Preserve every other part of the original photograph: full 3:2 frame, colors, background people, hands, clothing, and exact IEEE SUP'COM watermark lower left. No cropping, retouching, beautification, regenerated features, new text or changes beyond the left person's face blur. Keep original dimensions 1728x1152 if supported. This is a privacy redaction of an existing photo, not a new photograph.

