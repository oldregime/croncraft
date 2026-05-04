# CronCraft ⏱️

A beautiful, visual builder and translator for Cron expressions. 

Developers often struggle to remember cron syntax. CronCraft provides an elegant UI to build, validate, and translate cron schedules into plain, human-readable English in real-time.

## Features

- **Real-Time Translation**: See the English translation of your cron schedule as you type.
- **Visual Builder**: Individual inputs for Minute, Hour, Day of Month, Month, and Day of Week.
- **Quick Presets**: One-click generation for common schedules (e.g., "Every Midnight", "Weekdays at 9 AM").
- **Error Handling**: Immediate feedback on invalid cron syntax.
- **One-Click Copy**: Copy your validated cron string instantly.

## Tech Stack

- React + TypeScript
- Vite
- `cronstrue` for parsing
- Vanilla CSS + Lucide Icons

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/oldregime/croncraft.git
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```

## Motivation

Built to solve the universal developer problem of "what does this cron job actually do?" with a clean, fast, and dependency-light utility.
