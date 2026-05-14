<div align="center">
  <img src="logo.svg" alt="SinyalTV Logo" width="400" />

  <p align="center">
    <strong>Indonesia DVB-T2 Signal Coverage Interactive Map</strong>
  </p>

  <p align="center">
    <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-14.2.0-black?style=flat-square&logo=next.js" alt="Next.js" /></a>
    <a href="https://reactjs.org/"><img src="https://img.shields.io/badge/React-18.3.0-blue?style=flat-square&logo=react" alt="React" /></a>
    <a href="https://leafletjs.com/"><img src="https://img.shields.io/badge/Leaflet-1.9.4-green?style=flat-square&logo=leaflet" alt="Leaflet" /></a>
    <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="License: MIT" /></a>
  </p>
</div>

<br />

An interactive real-map platform built with **Next.js** + **Leaflet** that visualizes DVB-T2 digital television signal coverage across Indonesia.

![SinyalTV Screenshot](https://placeholder.com/screenshot.png)

## ✨ Features

- **Interactive Leaflet Map**: Centered on Indonesia with full pan/zoom capabilities.
- **Comprehensive Coverage**: 43 transmitter stations mapped across all 34 Indonesian provinces.
- **Realistic Signal Visualization**: Signal coverage circles with calculated radii based on transmitter power (1–10 kW).
- **MUX Operator Color-Coding**: Visual distinction for operators including TVRI, MNC Vision, Emtek/SCM, Media Group, Viva, Trans Media, KG Media, and Rajawali.
- **Advanced Filtering**:
  - Filter by island group (Jawa, Sumatera, Kalimantan, Sulawesi, Bali, Papua, NTB, NTT, Maluku).
  - Filter by specific MUX operator.
- **Search Capabilities**: Find transmitters by city or province name.
- **Detailed Information Panel**: View coverage radius, TX power, UHF frequency, MUX operators, and all available channels for each transmitter.
- **Map Customization**: Toggle between satellite and dark map tiles, and adjust visibility of coverage circles and markers.
- **ASO Tracking**: Displays Analog Switch-Off (ASO) status for each transmitter location.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (React)
- **Mapping Engine**: [Leaflet](https://leafletjs.com/) with [React-Leaflet](https://react-leaflet.js.org/)
- **Data Styling**: Custom CSS with global design tokens

## 📊 Data Sources

All mapping and technical data is derived from publicly available sources:

| Source | Data Used |
|--------|-----------|
| [siarandigital.kominfo.go.id](https://siarandigital.kominfo.go.id) | DVB-T2 service zones, ASO schedule, MUX operator zones |
| [Wikipedia](https://en.wikipedia.org/wiki/Digital_terrestrial_television_in_Indonesia) | Transmitter cities, launch dates, operator history |
| [Kominfo Regulation No. 05/2012](https://www.kominfo.go.id) | DVB-T2 standard adoption, frequency plan (UHF 478–694 MHz) |
| [SDPPI / Postel](https://www.postel.go.id) | Transmitter power reference, UHF channel assignments |

### DVB-T2 Technical Specs (Indonesia Standard)
```yaml
Standard:        DVB-T2 (since Kominfo Reg. 05/2012)
Modulation:      64 QAM
FEC Code Rate:   4/5
FFT Size:        32K-extended
Guard Interval:  1/16
Pilot Pattern:   4
Bandwidth:       8 MHz
Payload:         ~33 Mbps → 13 SD (2.5 Mbps) or 5 HD (6 Mbps) programs
Frequency:       UHF 478–694 MHz (Ch. 22–48)
ASO Completed:   August 2, 2023 (nationwide)
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sinyal-tv-indonesia
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **View the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

To create and run a production build:

```bash
npm run build
npm start
```

## 🏗 Project Structure

```text
tv-signal-map/
├── pages/
│   ├── _app.js          # Global app wrapper
│   └── index.js         # Main page
├── components/
│   ├── MapView.jsx      # Leaflet map (SSR disabled)
│   ├── Sidebar.jsx      # Filter panel & transmitter list
│   └── DetailPanel.jsx  # Transmitter detail overlay
├── data/
│   └── transmitters.js  # All 43 transmitter station records
├── styles/
│   └── globals.css      # Global design tokens & Leaflet overrides
├── public/
│   └── favicon.ico
├── next.config.js
└── package.json
```

## 🗃 Transmitter Data Schema

The mapping engine consumes transmitter data in the following format:

```javascript
{
  id: 'jkt-01',              // Unique station ID
  city: 'Jakarta',           // City name
  province: 'DKI Jakarta',   // Province
  island: 'Jawa',            // Island group
  lat: -6.2088,              // Latitude
  lng: 106.8456,             // Longitude
  coverageKm: 60,            // Estimated coverage radius (km)
  mux: ['TVRI', 'MNC', ...], // Active MUX operators
  channels: ['RCTI', ...],   // Available channels
  status: 'ASO Complete',    // ASO status
  frequency: 'UHF 28',       // UHF channel
  power: '10 kW',            // Transmitter power
}
```

## 🖥 MUX Operators

| Operator | Key | Color | Notes |
|----------|-----|-------|-------|
| **TVRI** (Public) | `TVRI` | 🔴 Red | Nationwide public MUX |
| **MNC Vision Networks** | `MNC` | 🔵 Blue | RCTI, MNCTV, GTV, iNews |
| **Emtek / SCM** | `EMTEK` | 🟢 Green | SCTV, Indosiar, O Channel |
| **Media Group** | `MG` | 🟡 Amber | Metro TV, others |
| **Viva Media Asia** | `VIVA` | 🟣 Purple | ANTV, tvOne |
| **Trans Media** | `TRANS` | 🩵 Teal | Trans TV, Trans7, CNN Indonesia |
| **KG Media** | `KG` | 🟠 Orange | Kompas TV |
| **Rajawali Corpora** | `RKT` | 🩷 Pink | RTV |

## 📝 Important Notes

- Coverage radii are **approximations** based on typical DVB-T2 transmitter power for each zone. Actual coverage depends on terrain, antenna height, and local interference.
- The Kominfo [siarandigital.kominfo.go.id](https://siarandigital.kominfo.go.id) portal and **SinyalTVDigital** app are the official government tools for checking exact signal strength at a specific location.
- For precise field strength data, refer to **PM Kominfo No. 6 of 2019** measurement standards.

## 📜 License

This project is licensed under the MIT License.

Data sources are public government and Wikipedia data. Attribution is required for Kominfo/SDPPI data usage.
