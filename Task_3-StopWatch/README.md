x# Interactive Stopwatch

A responsive stopwatch web application built with HTML, CSS, and vanilla JavaScript. It provides high-resolution timing, lap tracking, and interactive navigation without requiring a framework or build step.

## Features

- Start, pause, resume, and reset the stopwatch
- Track elapsed time in minutes, seconds, and milliseconds
- Record cumulative lap times and individual split times
- View and clear lap history
- Navigate between Home, Laps, and About sections
- Responsive layout for desktop and mobile screens
- Animated navigation and button states

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- [Tabler Icons](https://tabler.io/icons)

## Getting Started

No installation or build process is required.

1. Clone the repository:

   ```bash
   git clone https://github.com/Vishnu1215/CovalentX_Tasks.git
   ```

2. Open the stopwatch task directory:

   ```bash
   cd CovalentX_Tasks/Task_3-StopWatch
   ```

3. Open `index.html` in a web browser.

For the best development experience, you can also run the project with a local server such as the VS Code Live Server extension.

## How to Use

1. Select **Start** to begin timing.
2. Select **Lap** while the stopwatch is running to save a split.
3. Select **Pause** to stop the timer temporarily, then **Resume** to continue.
4. Open the **Laps** section to review recorded lap and split times.
5. Select **Reset** to return the timer to zero or **Clear** to remove lap history.

## Project Structure

```text
Task_3-StopWatch/
|-- index.html    # Page structure and controls
|-- style.css     # Layout, responsive design, and animations
|-- script.js     # Stopwatch, lap, and navigation logic
`-- README.md     # Project documentation
```

## Implementation Notes

The stopwatch uses `performance.now()` for high-resolution elapsed-time measurement and `requestAnimationFrame()` for smooth display updates. Lap splits are calculated from the difference between consecutive cumulative lap times.

## Author

[Vishnu1215](https://github.com/Vishnu1215)
