<div align="center">

# NutriScale

**Browser-based recipe nutrition calculator with real-time scaling and substitution**

![Chrome Extension API](https://img.shields.io/badge/Chrome%20Extension%20API-333?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-333?style=flat-square) ![USDA FoodData API](https://img.shields.io/badge/USDA%20FoodData%20API-333?style=flat-square) ![Chart.js](https://img.shields.io/badge/Chart.js-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Browser%20Extension-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-11%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Home cooks cannot easily calculate nutrition changes when modifying recipe servings or substituting ingredients on cooking websites

## Who Is This For?

Health-conscious home cooks, meal preppers, and fitness enthusiasts


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **One-click nutrition calculator overlay with serving size adjustment sliders and form inputs**
- **Ingredient substitution form with macro impact preview and allergen alert calculations**
- **Weekly nutrition progress dashboard with goal tracking and historical intake charts**
- **Personal recipe vault with add, edit, and delete capabilities for custom modifications**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| Chrome Extension API | Core dependency |
| JavaScript | Core dependency |
| USDA FoodData API | Core dependency |
| Chart.js | Core dependency |

## Getting Started

### Prerequisites

- Google Chrome or any Chromium-based browser
- Developer mode enabled in chrome://extensions

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-nutriscale.git
cd mvp-nutriscale
```

2. Open Chrome and navigate to `chrome://extensions`
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked** and select the project folder
5. The extension icon will appear in your toolbar

## Usage Guide

### Core Workflows

**1. One-click nutrition calculator overlay with serving size adjustment sliders and form inputs**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Ingredient substitution form with macro impact preview and allergen alert calculations**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Weekly nutrition progress dashboard with goal tracking and historical intake charts**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ✅ Pass |
| Has loading states | ⚠️ Needs attention |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ⚠️ Needs attention |
| Has tab navigation | ⚠️ Needs attention |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 11/14**

## Project Structure

```
├── manifest.json         # Extension manifest (V3)
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── background.js         # Service worker
└── icons/                # Extension icons
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
