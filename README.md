<<<<<<< HEAD
# 📡 SinyalTV — Indonesia DVB-T2 Signal Coverage Map

An interactive real-map platform built with **Next.js** + **Leaflet** that visualizes DVB-T2 digital television signal coverage across Indonesia.

![SinyalTV Screenshot](https://placeholder.com/screenshot.png)

---

## 🗺 Features

- **Interactive Leaflet map** centered on Indonesia with full pan/zoom
- **43 transmitter stations** across all 34 Indonesian provinces
- **Signal coverage circles** with realistic radii based on transmitter power (1–10 kW)
- **MUX operator color-coding**: TVRI, MNC Vision, Emtek/SCM, Media Group, Viva, Trans Media, KG Media, Rajawali
- **Filter by island**: Jawa, Sumatera, Kalimantan, Sulawesi, Bali, Papua, NTB, NTT, Maluku
- **Filter by MUX operator**
- **Search** by city or province name
- **Detail panel** showing: coverage radius, TX power, UHF frequency, MUX operators, all available channels
- **Satellite/dark tile** toggle
- **Coverage circle** and **marker** visibility toggles
- **ASO (Analog Switch-Off) status** for each transmitter

---

## 📊 Data Sources

All data is derived from publicly available sources:

| Source | Data Used |
|--------|-----------|
| [siarandigital.kominfo.go.id](https://siarandigital.kominfo.go.id) | DVB-T2 service zones, ASO schedule, MUX operator zones |
| [Wikipedia – Digital terrestrial TV in Indonesia](https://en.wikipedia.org/wiki/Digital_terrestrial_television_in_Indonesia) | Transmitter cities, launch dates, operator history |
| [Kominfo Regulation No. 05/2012](https://www.kominfo.go.id) | DVB-T2 standard adoption, frequency plan (UHF 478–694 MHz) |
| [SDPPI / Postel](https://www.postel.go.id) | Transmitter power reference, UHF channel assignments |
| Public research papers (BPOSTEL) | Technical parameters: 64QAM, 8MHz BW, 32K FFT, guard 1/16 |

### DVB-T2 Technical Specs (Indonesia Standard)
```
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

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone or copy project
cd tv-signal-map

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build

```bash
npm run build
npm start
```

---

## 🏗 Project Structure

```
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

---

## 🗃 Transmitter Data Schema

Each transmitter record contains:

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

---

## 🖥 MUX Operators

| Operator | Key | Color | Notes |
|----------|-----|-------|-------|
| TVRI (Public) | `TVRI` | 🔴 Red | Nationwide public MUX |
| MNC Vision Networks | `MNC` | 🔵 Blue | RCTI, MNCTV, GTV, iNews |
| Emtek / SCM | `EMTEK` | 🟢 Green | SCTV, Indosiar, O Channel |
| Media Group | `MG` | 🟡 Amber | Metro TV, others |
| Viva Media Asia | `VIVA` | 🟣 Purple | ANTV, tvOne |
| Trans Media | `TRANS` | 🩵 Teal | Trans TV, Trans7, CNN Indonesia |
| KG Media | `KG` | 🟠 Orange | Kompas TV |
| Rajawali Corpora | `RKT` | 🩷 Pink | RTV |

---

## 📝 Notes

- Coverage radii are **approximations** based on typical DVB-T2 transmitter power for each zone. Actual coverage depends on terrain, antenna height, and local interference.
- The Kominfo `siarandigital.kominfo.go.id` portal and **SinyalTVDigital** app are the official government tools for checking exact signal strength at a specific location.
- For precise field strength data, refer to **PM Kominfo No. 6 of 2019** measurement standards.

---

## 📜 License

MIT — Data sources are public government and Wikipedia data. Attribution required for Kominfo/SDPPI data usage.
=======
# television-digimaps
>>>>>>> b73c2f1abc0f45eefac1dde3e248efb44bb2bb7e
