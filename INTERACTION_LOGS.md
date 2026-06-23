# Interaction Logs

## AI-Human Collaboration

This project was developed through an iterative AI-human workflow.

### What I Asked AI To Help With

- Merge and organise the project files.
- Improve the Python backend for webcam eye tracking.
- Add accessibility settings:
  - high contrast colours
  - colour-blind friendly colours
  - soothing colours
  - small, medium, and large text
  - English, Chinese, Malay, and Tamil language options
- Build an aesthetic web frontend.
- Connect the frontend to the Python backend using a local REST-style API.
- Add safe-test and live-control modes.
- Debug camera preview size, unstable tracking messages, and button state issues.
- Package the app into a shareable zip.
- Create a public GitHub Pages demo site.

### Human Judgement And Testing

I made the key product decisions and tested the app in real conditions. Examples:

- I tested the webcam tracking in different lighting conditions.
- I noticed the eye tracking struggled in darker lighting.
- I judged that the "Reading iris position" message felt too long and made the app look stuck.
- I decided that triple blink was a better click action than dwell click.
- I chose to keep audio guidance in English only because multilingual audio was not reliable enough.
- I decided the frontend needed to be more aesthetic because hackathon judges value presentation.
- I tested colour theme switching and noticed when controls changed back after a few seconds.
- I decided the public website should be a demo/download page because the real tracker needs local webcam and mouse control.

### Example Prompt Themes

The AI-human interaction included prompts such as:

- "Add colour schemes, text size, and language options to the backend."
- "Make sure there are no errors and test it from scratch."
- "The tracking couldn't really track my eyes, but it was kind of dark here."
- "Can you make the click into triple blink instead?"
- "Change the backend to constantly trace the white part of the eye and trace the iris."
- "I want an aesthetic frontend."
- "When the colour option changes, the main screen colour changes."
- "The buttons change to another button after a few seconds."
- "Give me the zipped file with instructions."
- "They say it needs to be publicly accessible."

## Human-Human Collaboration

The project goal came from the idea of making computer control more inclusive for people who may have limited hand mobility.

Human contributions included:

- Defining the problem: making laptop interaction possible with eyes and blinks.
- Prioritising accessibility features for a wider range of users.
- Testing the webcam tracker manually.
- Giving feedback on what felt confusing, slow, or visually unclear.
- Making final judgement calls on demo readiness and submission requirements.

## Stakeholder Considerations

Potential users include people with reduced hand mobility, temporary injuries, or situations where using a mouse and keyboard is difficult.

Key stakeholder concerns considered:

- Safety: safe-test mode was added before live control.
- Privacy: webcam processing runs locally on the user's laptop.
- Accessibility: colour themes, text size, and language settings were included.
- Usability: confusing or noisy status messages were reduced.
- Demo reliability: a public website was created separately from the local tracker.

## Evidence Of Iteration

Major changes were made after testing and feedback:

- Camera preview layout was adjusted after it appeared too small.
- Tracking status messages were reduced because they made the app feel stuck.
- Triple blink was added for clicking.
- Theme switching was fixed so the main screen changes colour immediately.
- Button state logic was fixed after controls changed unexpectedly after a few seconds.
- A downloadable zip and run instructions were created for sharing.

## Repository Files Related To Collaboration

- `docs/INTERACTION_LOGS.md` - this interaction log.
- `RUN_INSTRUCTIONS.txt` - run instructions created for sharing.
- `public_demo/UPLOAD_TO_GITHUB.txt` - GitHub Pages upload instructions.
- `README.md` - project overview.
