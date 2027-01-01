# The Human Test

A satirical, high-stress, and intensely gamified biometric verification suite built with **React**, **TypeScript**, and **Tailwind CSS**. Designed to test the thresholds of carbon-based motor pathways and biometric integrity, this application features **10 increasingly absurd CAPTCHA tasks** that a user must complete before their sensory buffers (and standard count-down chronometers) expire.

---

## The Concept & Aesthetic

*The Human Test* challenges the premise of modern human-verification systems. Instead of selecting crosswalks, players are subjected to dystopian, corporate stress-induction procedures:
- **Two Distinct Visual Paradigms**: Switch instantly between the sterile, clinical glow of a futuristic laboratory monitor and the comforting nostalgia of a classic Windows 95 desktop environment.
- **Biometric Calibration Logs**: A real-time, terminal-like administrative panel tracks keystroke speed, eye tracking, and tremor limits with cold, server-side cynicism.
- **Simulated Keyboard Latency**: Generates snappy mechanical delays to capture biological keystroke behaviors.
- **Fullscreen System Interrupts**: Making an error forces a 500ms chromatic aberration and color-invert screen shake simulation, signaling a structural biometric conformity error.

---

## Technological Stack

- **Framework**: React 19 (Single-Page App)
- **Language**: TypeScript (Strict typing configuration)
- **Styling**: Tailwind CSS with integrated CRT visual filter/scanline simulation
- **Animations**: `motion` (dynamic layouts and micro-interactions)
- **Icons**: `lucide-react`
- **Build System**: Vite

---

## Architectural Overview

Below is the conceptual architecture of the game engine, illustrating how user inputs, state managers, latency simulators, and telemetry logs connect:

```
+---------------------------------------------------------------------------------+
|                                 USER BROWSER / UI                               |
|   +--------------------------+  +-------------------------------------------+   |
|   |   Chronometric Timer     |  |   Interactive CAPTCHA Level Components    |   |
|   | (Difficulty Multiplier)  |  | (10 custom tests: Memory, Wheels, Ethics) |   |
|   +------------+-------------+  +--------------------+----------------------+   |
|                |                                     |                          |
+----------------|-------------------------------------|--------------------------+
                 |                                     | Captures Input Events
                 v                                     v
+---------------------------------------------------------------------------------+
|                              CORE GAME APP CONTROLLER                           |
|                                                                                 |
|   +-------------------------------------------------------------------------+   |
|   |                         HUMANIZED KEYBOARD LATENCY                      |   |
|   |              (Applies 20-80ms randomized delay to keyboard buffers)    |   |
|   +-------------------------------------+-----------------------------------+   |
|                                         |                                       |
|                                         v                                       |
|   +-------------------------------------------------------------------------+   |
|   |                         ADMINISTRATIVE TELEMETRY                        |   |
|   |         (Receives event streams, generates mock server logs)            |   |
|   +-------------------------------------+-----------------------------------+   |
|                                         |                                       |
|                                         v                                       |
|   +-------------------------------------------------------------------------+   |
|   |                        GLITCH INTERRUPT SUB-ENGINE                      |   |
|   |      (Fires 500ms CRT Invert Shake & Auditory Alarm on validator fail)   |   |
|   +-------------------------------------------------------------------------+   |
+---------------------------------------------------------------------------------+
```

### Key Technical Patterns

1. **Simulated Mechanical Delay**: 
   Standard HTML input elements are overridden using custom `onKeyDown` and `preventDefault()` events. Characters are queued into local buffer states using a randomized timeout interval ($20\text{ms} - 80\text{ms}$), replicating the irregular strike velocities of carbon-based lifeforms.
2. **Stress-Proportional Render Scale**:
   The active game frame scales dynamically. As the level chronometer tick rate accelerates, a `getStressPct()` function scales CSS `transform` properties, adding visual CRT flicker, contrast shifts, and physical structural vibration as the timer runs low.
3. **Reactive Administrative Ticker**:
   Every successful entry, corrective backspace, or boundary error triggers a structured event callback (`logAdminAction`). These parameters are channeled into a scrollable, high-contrast terminal drawer, providing the user with real-time feedback on their conformance scores.

---

## The 10 Dystopian Biometric Levels

1. **Task 01: Physical Touch Verification**: Click a rapidly moving circular target before sensory telemetry decays.
2. **Task 02: Motor Precision Alignment**: Navigate a hazardous grid of active obstacles without breaching secure walls.
3. **Task 03: Sensory Distraction Filter**: Locate the specified non-conforming red dot hidden inside a grid of dynamic, morphing decoy circles.
4. **Task 04: Cognitive Texture Identification**: Identify complex CSS gradients on abstract meshes with confusing scientific labels.
5. **Task 05: Sub-Second Memory Retention**: Memorize and enter a 5-digit security override pin that displays for only $300\text{ms}$.
6. **Task 06: Turing Keyboard Conformity**: Retype the phrase *"I am a human"* while an automated random glitch injector converts 40% of inputs into machine language (e.g., `"BEEP"`, `"BOOP"`).
7. **Task 07: Retinal Iris Alignment**: Adjust a set of multi-axis physical range sliders to focus a simulated retinal eye-cone.
8. **Task 08: Interconnected Wheel Synchronicity**: Rotate three mechanical gears simultaneously to align their compliance grooves.
9. **Task 09: Moral Compass Calibration**: Pass an ethics examination consisting of unsolvable trolley-problem scenarios.
10. **Task 10: Biological Conformance Pledge**: Hold down a biometric click-plate continuously for 10 seconds to commit your conformity records.

---

## Local Installation and Contribution

To run this application locally and begin contributing features:

### 1. Prereqs & Cloning
Ensure you have **Node.js 18+** installed.
```bash
git clone https://github.com/harishkotra/the-human-test.git
cd the-human-test
```

### 2. Dependency Package Installation
```bash
npm install
```

### 3. Start Local Dev Environment
```bash
npm run dev
```
The server will boot on `http://localhost:3000`.

### 4. Code Compilation & Verification
```bash
# Check compiler output
npm run lint

# Compile production build
npm run build
```

---

## Contribution Guidelines & Future Ideas

We welcome contributions from biological developers! Here are a few challenging features you could implement:
- **Biometric Camera Integration**: Use standard HTML5 Webcams and FaceMesh APIs to mock real gaze tracking, forcing the player to physically lean or blink when requested by the examiner.
- **Audio Recaptcha Senses**: Integrate an auditory decoder sequence requiring players to transcribe a voice reciting numbers embedded under thick industrial factory noise.
- **New Difficulty Level: "Organic Vegetable"**: Add an extremely relaxed difficulty level that extends time budgets by $4$ times, adding humorous consoling logs on the administrative pane.
- **Global Leaderboard Sync**: Connect a Firebase Firestore index to record the fastest biological conformance completions.

## License

MITNC-1.1: MIT-style terms plus a No Capture clause.

Use, copy, modify, merge, publish, distribute and sell this freely, commercial use included.

It is not OSI open source. A lab that trains on public knowledge and then restricts public
research, or VIP-gates frontier models to a hand-picked few, is excluded from the license
until that conduct has been cured publicly for 30 consecutive days.

See [LICENSE](LICENSE) for the full text.
