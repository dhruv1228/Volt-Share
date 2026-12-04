import React, { useState, useRef } from 'react';
import {
  ArrowLeft,
  MapPin,
  CloudUpload,
  ChevronDown,
  User,
  CheckCircle2,
  X,
  Zap,
  Search,
  Home,
  Activity,
  Trash2,
  Navigation,
  Menu
} from 'lucide-react';

/**
 * Custom SVG recreation of the Volt Charge logo:
 * Circular white/emerald badge with a front-facing EV car silhouette,
 * negative-space lightning bolt cutting diagonally through the center,
 * and an electric plug cord wrapping around the circular border.
 */
const VoltChargeLogo = ({ className = "w-10 h-10" }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Volt Charge Logo"
  >
    {/* Outer White Circle Backing with Subtle Border */}
    <circle cx="100" cy="100" r="96" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="2" />

    {/* Top Arc Ring */}
    <path
      d="M 27 65 A 80 80 0 0 1 173 65"
      stroke="#168A53"
      strokeWidth="12"
      strokeLinecap="round"
    />

    {/* Bottom-Left Arc Cord leading into Plug */}
    <path
      d="M 22 118 A 80 80 0 0 0 92 179"
      stroke="#168A53"
      strokeWidth="12"
      strokeLinecap="round"
    />

    {/* Bottom-Right Short Cord Tail */}
    <path
      d="M 140 169 A 80 80 0 0 0 176 122"
      stroke="#168A53"
      strokeWidth="12"
      strokeLinecap="round"
    />

    {/* Electric Plug Body at Bottom Center */}
    <path
      d="M 110 161 H 116 C 118.2 161 120 162.8 120 165 V 191 C 120 193.2 118.2 195 116 195 H 110 C 97.8 195 88 187.4 88 178 C 88 168.6 97.8 161 110 161 Z"
      fill="#168A53"
    />
    {/* Plug Prongs */}
    <rect x="118" y="166" width="16" height="6.5" rx="3.25" fill="#168A53" />
    <rect x="118" y="182" width="16" height="6.5" rx="3.25" fill="#168A53" />

    {/* Car Cabin Roof & Windshield Frame */}
    <path
      d="M 41 77 L 55 57 C 61 49 71 45 83 44 C 94 43 106 43 117 44 C 129 45 139 49 145 57 L 159 77 H 148 L 136 60 C 132 55 126 53 116 52 C 105 51 95 51 84 52 C 74 53 68 55 64 60 L 52 77 H 41 Z"
      fill="#168A53"
    />

    {/* Side Mirrors */}
    <path
      d="M 38 75 C 38 69 36 65 28 65 C 20 65 16 68 16 72 C 16 76 22 78 34 79 L 41 79 Z"
      fill="#168A53"
    />
    <path
      d="M 162 75 C 162 69 164 65 172 65 C 180 65 184 68 184 72 C 184 76 178 78 166 79 L 159 79 Z"
      fill="#168A53"
    />

    {/* Main Car Front Grille & Bumper Silhouette */}
    <path
      d="M 35 76 H 165 C 177 80 183 87 184 99 C 185 112 182 126 174 134 C 173 122 167 115 159 114 C 165 119 166 127 163 134 C 159 141 151 144 140 144 H 60 C 49 144 41 141 37 134 C 34 127 35 119 41 114 C 33 115 27 122 26 134 C 18 126 15 112 16 99 C 17 87 23 80 35 76 Z"
      fill="#168A53"
    />

    {/* Left Headlight Cutout */}
    <path
      d="M 25 89 C 39 93 58 99 65 110 C 51 108 35 106 30 102 C 26 99 25 93 25 89 Z"
      fill="#FFFFFF"
    />

    {/* Right Headlight Cutout */}
    <path
      d="M 175 89 C 161 93 142 99 135 110 C 149 108 165 106 170 102 C 174 99 175 93 175 89 Z"
      fill="#FFFFFF"
    />

    {/* Green Lower Lightning Tail Extension */}
    <polygon points="78,136 74,158 94,136" fill="#168A53" />
    <polygon points="94,142 76,164 106,142" fill="#168A53" />

    {/* Center Diagonal Lightning Bolt Cutout (Negative Space) */}
    <polygon
      points="103,72 75,112 101,112 79,154 125,101 98,101 124,72"
      fill="#FFFFFF"
    />
  </svg>
);

/**
 * Realistic SVG Illustration of an EV Charging Station for the default preview thumbnail
 * matching the mockup's outdoor EV charger photo aesthetic.
 */
const DefaultChargerPreviewSVG = () => (
  <svg
    viewBox="0 0 320 200"
    className="w-full h-full object-cover"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Sample EV Charging Station"
  >
    <defs>
      <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#94A3B8" />
        <stop offset="100%" stopColor="#CBD5E1" />
      </linearGradient>
      <linearGradient id="buildingGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#D6CFC2" />
        <stop offset="100%" stopColor="#B8AFA0" />
      </linearGradient>
      <linearGradient id="pavementGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#64748B" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>

    {/* Background Sky & Building */}
    <rect width="320" height="200" fill="url(#skyGrad)" />
    <rect x="0" y="0" width="210" height="135" fill="url(#buildingGrad)" />
    {/* Building Architectural Recesses */}
    <rect x="18" y="38" width="52" height="82" rx="2" fill="#475569" opacity="0.75" />
    <rect x="85" y="45" width="44" height="75" rx="2" fill="#334155" opacity="0.65" />
    {/* Greenery / Foliage on Right */}
    <circle cx="245" cy="40" r="45" fill="#4D7C5B" />
    <circle cx="285" cy="55" r="42" fill="#3B6648" />
    <circle cx="215" cy="60" r="32" fill="#5D8C6B" />

    {/* Asphalt & Parking Area */}
    <polygon points="0,128 320,120 320,200 0,200" fill="url(#pavementGrad)" />

    {/* Parked EV Cars in Background */}
    <g transform="translate(185, 98)">
      <rect x="8" y="10" width="54" height="18" rx="6" fill="#1E293B" />
      <path d="M 16 10 L 23 2 H 48 L 55 10 Z" fill="#334155" />
      <circle cx="20" cy="28" r="5.5" fill="#0F172A" />
      <circle cx="50" cy="28" r="5.5" fill="#0F172A" />
    </g>
    <g transform="translate(232, 102)">
      <rect x="6" y="9" width="56" height="17" rx="5" fill="#F8FAFC" />
      <path d="M 14 9 L 21 2 H 46 L 53 9 Z" fill="#CBD5E1" />
      <circle cx="18" cy="26" r="5.5" fill="#0F172A" />
      <circle cx="48" cy="26" r="5.5" fill="#0F172A" />
    </g>

    {/* Grass Island Patch */}
    <ellipse cx="135" cy="176" rx="55" ry="14" fill="#4E8B57" />
    <ellipse cx="135" cy="175" rx="46" ry="10" fill="#5FA068" />

    {/* Protection Bollards */}
    <rect x="96" y="138" width="4.5" height="34" rx="2" fill="#1E293B" />
    <rect x="172" y="138" width="4.5" height="34" rx="2" fill="#1E293B" />

    {/* Charging Cable Loop */}
    <path
      d="M 116 112 C 102 124, 103 156, 117 162"
      stroke="#0F172A"
      strokeWidth="3.5"
      fill="none"
    />

    {/* White & Emerald EV Charging Pedestal */}
    <rect x="115" y="48" width="42" height="124" rx="4" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
    {/* Green Center Fascia */}
    <rect x="122" y="56" width="28" height="96" rx="2" fill="#168A53" />
    {/* Digital Screen Display */}
    <rect x="126" y="64" width="20" height="16" rx="2" fill="#0F172A" />
    <rect x="129" y="67" width="14" height="10" rx="1" fill="#34D399" opacity="0.85" />
    {/* Charger Status Icon */}
    <circle cx="136" cy="95" r="5" fill="#FFFFFF" opacity="0.9" />
    {/* Base Plinth */}
    <rect x="111" y="168" width="50" height="6" rx="1.5" fill="#334155" />
  </svg>
);

const PRESET_LOCATIONS = [
  {
    name: "GreenTech EV Hub, Sector 18",
    address: "Plot 42, Sector 18, Noida, Uttar Pradesh 201301",
    coords: "28.5708° N, 77.3261° E",
    x: 34,
    y: 42
  },
  {
    name: "Taj East Gate Fast Charge Plaza",
    address: "Fatehabad Road, Tajganj, Agra, Uttar Pradesh 282001",
    coords: "27.1615° N, 78.0512° E",
    x: 62,
    y: 58
  },
  {
    name: "Cyber City Solar Supercharger",
    address: "DLF Phase 2, Sector 24, Gurugram, Haryana 122002",
    coords: "28.4950° N, 77.0895° E",
    x: 48,
    y: 28
  },
  {
    name: "Indiranagar Community Volt Point",
    address: "100 Feet Road, HAL 2nd Stage, Bengaluru, Karnataka 560038",
    coords: "12.9784° N, 77.6408° E",
    x: 74,
    y: 72
  }
];

export default function App() {
  // Active navigation tab state
  const [activeTab, setActiveTab] = useState('Publish Charger');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Form state matching all fields in the Publish Your Charger interface
  const [formData, setFormData] = useState({
    chargerName: '',
    address: '',
    coordinates: '',
    connectorType: '',
    chargingPower: '',
    pricePerKwh: '',
    availability: 'Always Available',
    description: ''
  });

  // Validation error messages
  const [errors, setErrors] = useState({});

  // Photo uploads state (starts with null to display the default realistic station preview)
  const [uploadedPhotos, setUploadedPhotos] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  // Interactive Map Picker Modal state
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [pinPosition, setPinPosition] = useState({ x: 50, y: 50 });
  const [tempMapSelection, setTempMapSelection] = useState(PRESET_LOCATIONS[1]);

  // Published chargers list (used in "My Activity" and "Find Chargers")
  const [publishedChargers, setPublishedChargers] = useState([
    {
      id: 'vc-101',
      chargerName: 'Volt Charge Eco Station #01',
      address: '45 MG Road, Civil Lines, Agra, UP',
      coordinates: '27.1983° N, 78.0059° E',
      connectorType: 'CCS2 (DC Fast)',
      chargingPower: '60 kW',
      pricePerKwh: '18',
      availability: 'Always Available',
      description: 'High-speed solar-assisted DC fast charger with covered parking and lounge access.',
      status: 'Active',
      publishedAt: '2 days ago',
      image: null
    }
  ]);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (title, subtitle) => {
    setToastMessage({ title, subtitle });
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  // Input change handler
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  // File upload processing
  const handleFilesAdded = (filesList) => {
    const validFiles = Array.from(filesList).filter((file) =>
      file.type.startsWith('image/')
    );
    if (validFiles.length === 0) return;

    validFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedPhotos((prev) => [
          ...prev,
          {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            url: e.target.result
          }
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFilesAdded(e.dataTransfer.files);
    }
  };

  const removePhoto = (id) => {
    setUploadedPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  // Map click handler
  const handleMapCanvasClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const yPct = Math.max(10, Math.min(90, Math.round(((e.clientY - rect.top) / rect.height) * 100)));
    setPinPosition({ x: xPct, y: yPct });

    const lat = (27.1 + (50 - yPct) * 0.012).toFixed(4);
    const lng = (78.0 + (xPct - 50) * 0.014).toFixed(4);
    setTempMapSelection({
      name: 'Pinned Custom Location',
      address: `Plot ${xPct + 12}, Green Corridor Avenue, Sector ${Math.ceil(yPct / 5)}`,
      coords: `${lat}° N, ${lng}° E`,
      x: xPct,
      y: yPct
    });
  };

  const confirmMapSelection = () => {
    setFormData((prev) => ({
      ...prev,
      address: prev.address.trim() ? prev.address : tempMapSelection.address,
      coordinates: tempMapSelection.coords
    }));
    if (errors.address) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.address;
        return updated;
      });
    }
    setIsMapOpen(false);
    triggerToast('Location Pinned', `Coordinates ${tempMapSelection.coords} attached to your charger.`);
  };

  // Validate and submit form
  const handlePublishSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.chargerName.trim()) {
      newErrors.chargerName = 'Charger name is required';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Full station address is required';
    }
    if (!formData.connectorType) {
      newErrors.connectorType = 'Please select a connector type';
    }
    if (!formData.chargingPower) {
      newErrors.chargingPower = 'Please select charging power';
    }
    if (!formData.pricePerKwh.trim() || isNaN(Number(formData.pricePerKwh)) || Number(formData.pricePerKwh) <= 0) {
      newErrors.pricePerKwh = 'Enter a valid price per kWh (₹)';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const newEntry = {
      id: `vc-${Date.now()}`,
      chargerName: formData.chargerName.trim(),
      address: formData.address.trim(),
      coordinates: formData.coordinates || '27.1767° N, 78.0081° E',
      connectorType: formData.connectorType,
      chargingPower: formData.chargingPower,
      pricePerKwh: formData.pricePerKwh.trim(),
      availability: formData.availability,
      description: formData.description.trim() || 'Community EV charging point listed on Volt Charge.',
      status: 'Active',
      publishedAt: 'Just now',
      image: uploadedPhotos.length > 0 ? uploadedPhotos[0].url : null
    };

    setPublishedChargers((prev) => [newEntry, ...prev]);

    // Reset form
    setFormData({
      chargerName: '',
      address: '',
      coordinates: '',
      connectorType: '',
      chargingPower: '',
      pricePerKwh: '',
      availability: 'Always Available',
      description: ''
    });
    setUploadedPhotos([]);
    setErrors({});

    triggerToast(
      'Charger Published Successfully!',
      `"${newEntry.chargerName}" is now live on Volt Charge.`
    );
  };

  const navLinks = ['Home', 'Find Chargers', 'Publish Charger', 'My Activity'];

  return (
    <div className="min-h-screen bg-[#F4F7F6] text-[#111827] font-sans antialiased selection:bg-[#168A53]/20 selection:text-[#168A53]">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-gray-200/90 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          {/* Left: Brand Logo & "Volt Charge" Name */}
          <button
            type="button"
            onClick={() => setActiveTab('Publish Charger')}
            className="flex items-center gap-2.5 focus:outline-none group"
          >
            <VoltChargeLogo className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-200 group-hover:scale-105" />
            <span className="text-[20px] sm:text-[22px] font-bold tracking-tight text-[#168A53]">
              Volt Charge
            </span>
          </button>

          {/* Center: Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 h-full" aria-label="Primary Navigation">
            {navLinks.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative h-full flex items-center text-[15px] transition-colors duration-150 px-1 ${
                    isActive
                      ? 'font-semibold text-[#111827]'
                      : 'font-medium text-gray-600 hover:text-[#168A53]'
                  }`}
                >
                  {tab}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#168A53] rounded-t-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Circular User Profile Avatar & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveTab('My Activity')}
              title="My Volt Charge Profile"
              className="w-9 h-9 rounded-full bg-[#E5E9EC] hover:bg-[#D5DDE2] border border-gray-200/80 flex items-center justify-center text-[#1E293B] transition-colors focus:outline-none focus:ring-2 focus:ring-[#168A53]/40 overflow-hidden"
            >
              <svg viewBox="0 0 36 36" className="w-full h-full" fill="none">
                <circle cx="18" cy="18" r="18" fill="#E2E8F0" />
                <circle cx="18" cy="13.5" r="5.5" fill="#1E293B" />
                <path
                  d="M7.5 31.5C9.2 26.2 13.1 23.5 18 23.5C22.9 23.5 26.8 26.2 28.5 31.5"
                  fill="#1E293B"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              aria-label="Toggle Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-2 space-y-1">
            {navLinks.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setActiveTab(tab);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                  activeTab === tab
                    ? 'bg-[#168A53]/10 text-[#168A53] font-semibold'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Success Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 max-w-md bg-white border border-[#168A53]/30 shadow-xl rounded-xl p-4 flex items-start gap-3.5 animate-in fade-in slide-in-from-bottom-4 duration-200">
          <div className="w-9 h-9 rounded-full bg-[#168A53]/15 text-[#168A53] flex items-center justify-center shrink-0 mt-0.5">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900">{toastMessage.title}</p>
            <p className="text-xs text-gray-600 mt-0.5">{toastMessage.subtitle}</p>
            {activeTab === 'Publish Charger' && (
              <button
                type="button"
                onClick={() => {
                  setActiveTab('My Activity');
                  setToastMessage(null);
                }}
                className="mt-2 text-xs font-semibold text-[#168A53] hover:underline"
              >
                View in My Activity →
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            className="text-gray-400 hover:text-gray-600 p-1"
            aria-label="Close notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* MAIN CONTENT AREA */}
      <main className="max-w-[1220px] mx-auto px-4 sm:px-8 py-7 sm:py-9">
        {activeTab === 'Publish Charger' && (
          <div>
            {/* Page Header with Back Arrow */}
            <div className="flex items-start gap-3.5 mb-7">
              <button
                type="button"
                onClick={() => setActiveTab('Find Chargers')}
                title="Back to Chargers"
                className="mt-1 p-1.5 -ml-1.5 rounded-lg text-gray-800 hover:bg-gray-200/70 transition-colors focus:outline-none"
                aria-label="Go back"
              >
                <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
              </button>
              <div>
                <h1 className="text-[24px] sm:text-[28px] font-bold text-[#111827] leading-tight tracking-tight">
                  Publish Your Charger
                </h1>
                <p className="text-[14px] sm:text-[15px] text-[#4B5563] mt-1">
                  Share your charging station with the EV community
                </p>
              </div>
            </div>

            {/* Two-Column Responsive Form Layout */}
            <form onSubmit={handlePublishSubmit} noValidate>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* LEFT CARD: Charger Details */}
                <section className="bg-white rounded-xl border border-gray-200/90 shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-6 sm:p-7">
                  <h2 className="text-[18px] font-bold text-[#111827] mb-5">
                    Charger Details
                  </h2>

                  <div className="space-y-5">
                    {/* 1. Charger Name * */}
                    <div>
                      <label
                        htmlFor="chargerName"
                        className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                      >
                        Charger Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="chargerName"
                        type="text"
                        value={formData.chargerName}
                        onChange={(e) => handleInputChange('chargerName', e.target.value)}
                        placeholder="e.g. Green Energy Charger"
                        className={`w-full h-11 px-3.5 rounded-lg border text-[14px] text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.chargerName
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-gray-200 focus:border-[#168A53] focus:ring-[#168A53]/15'
                        }`}
                      />
                      {errors.chargerName && (
                        <p className="text-xs text-red-600 mt-1">{errors.chargerName}</p>
                      )}
                    </div>

                    {/* 2. Address * */}
                    <div>
                      <label
                        htmlFor="address"
                        className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                      >
                        Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="address"
                        type="text"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        placeholder="Enter full address"
                        className={`w-full h-11 px-3.5 rounded-lg border text-[14px] text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 ${
                          errors.address
                            ? 'border-red-400 focus:ring-red-200'
                            : 'border-gray-200 focus:border-[#168A53] focus:ring-[#168A53]/15'
                        }`}
                      />
                      {errors.address && (
                        <p className="text-xs text-red-600 mt-1">{errors.address}</p>
                      )}
                    </div>

                    {/* 3. Location -> Pick on Map */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="block text-[14px] font-semibold text-[#1F2937]">
                          Location
                        </span>
                        {formData.coordinates && (
                          <span className="text-xs font-medium text-[#168A53] bg-[#168A53]/10 px-2 py-0.5 rounded-full">
                            {formData.coordinates}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsMapOpen(true)}
                        className="w-full h-11 px-4 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 active:bg-gray-100 text-[#1F2937] font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#168A53]/20"
                      >
                        <MapPin className="w-[18px] h-[18px] text-[#111827] fill-[#111827]/15" />
                        <span>
                          {formData.coordinates ? 'Update Pinned Location' : 'Pick on Map'}
                        </span>
                      </button>
                    </div>

                    {/* 4. Bottom Row Split: Connector Type * & Charging Power (kW) * */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-0.5">
                      {/* Connector Type * */}
                      <div>
                        <label
                          htmlFor="connectorType"
                          className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                        >
                          Connector Type <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="connectorType"
                            value={formData.connectorType}
                            onChange={(e) => handleInputChange('connectorType', e.target.value)}
                            className={`w-full h-11 pl-3.5 pr-9 rounded-lg border bg-white text-[14px] appearance-none transition-colors focus:outline-none focus:ring-2 ${
                              formData.connectorType ? 'text-gray-900' : 'text-gray-700'
                            } ${
                              errors.connectorType
                                ? 'border-red-400 focus:ring-red-200'
                                : 'border-gray-200 focus:border-[#168A53] focus:ring-[#168A53]/15'
                            }`}
                          >
                            <option value="">Select type</option>
                            <option value="Type 2 (AC)">Type 2 (AC)</option>
                            <option value="CCS2 (DC Fast)">CCS2 (DC Fast)</option>
                            <option value="CHAdeMO">CHAdeMO</option>
                            <option value="Bharat AC-001">Bharat AC-001</option>
                            <option value="Bharat DC-001">Bharat DC-001</option>
                            <option value="Type 1">Type 1</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-gray-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                        {errors.connectorType && (
                          <p className="text-xs text-red-600 mt-1">{errors.connectorType}</p>
                        )}
                      </div>

                      {/* Charging Power (kW) * */}
                      <div>
                        <label
                          htmlFor="chargingPower"
                          className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                        >
                          Charging Power (kW) <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="chargingPower"
                            value={formData.chargingPower}
                            onChange={(e) => handleInputChange('chargingPower', e.target.value)}
                            className={`w-full h-11 pl-3.5 pr-9 rounded-lg border bg-white text-[14px] appearance-none transition-colors focus:outline-none focus:ring-2 ${
                              formData.chargingPower ? 'text-gray-900' : 'text-gray-700'
                            } ${
                              errors.chargingPower
                                ? 'border-red-400 focus:ring-red-200'
                                : 'border-gray-200 focus:border-[#168A53] focus:ring-[#168A53]/15'
                            }`}
                          >
                            <option value="">Select power</option>
                            <option value="3.3 kW">3.3 kW</option>
                            <option value="7.4 kW">7.4 kW</option>
                            <option value="11 kW">11 kW</option>
                            <option value="22 kW">22 kW</option>
                            <option value="50 kW">50 kW</option>
                            <option value="60 kW">60 kW</option>
                            <option value="120 kW">120 kW</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-gray-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                        {errors.chargingPower && (
                          <p className="text-xs text-red-600 mt-1">{errors.chargingPower}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </section>

                {/* RIGHT CARD: Pricing & Availability */}
                <section className="bg-white rounded-xl border border-gray-200/90 shadow-[0_1px_3px_rgba(16,24,40,0.03)] p-6 sm:p-7">
                  <h2 className="text-[18px] font-bold text-[#111827] mb-5">
                    Pricing & Availability
                  </h2>

                  <div className="space-y-5">
                    {/* 1. Top Row Split: Price per kWh (₹) * & Availability */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Price per kWh (₹) * */}
                      <div>
                        <label
                          htmlFor="pricePerKwh"
                          className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                        >
                          Price per kWh (₹) <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="pricePerKwh"
                          type="number"
                          min="1"
                          step="0.5"
                          value={formData.pricePerKwh}
                          onChange={(e) => handleInputChange('pricePerKwh', e.target.value)}
                          placeholder="e.g. 18"
                          className={`w-full h-11 px-3.5 rounded-lg border text-[14px] text-gray-900 placeholder:text-gray-400 transition-colors focus:outline-none focus:ring-2 ${
                            errors.pricePerKwh
                              ? 'border-red-400 focus:ring-red-200'
                              : 'border-gray-200 focus:border-[#168A53] focus:ring-[#168A53]/15'
                          }`}
                        />
                        {errors.pricePerKwh && (
                          <p className="text-xs text-red-600 mt-1">{errors.pricePerKwh}</p>
                        )}
                      </div>

                      {/* Availability */}
                      <div>
                        <label
                          htmlFor="availability"
                          className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                        >
                          Availability
                        </label>
                        <div className="relative">
                          <select
                            id="availability"
                            value={formData.availability}
                            onChange={(e) => handleInputChange('availability', e.target.value)}
                            className="w-full h-11 pl-3.5 pr-9 rounded-lg border border-gray-200 bg-white text-[14px] text-gray-900 appearance-none transition-colors focus:outline-none focus:border-[#168A53] focus:ring-2 focus:ring-[#168A53]/15"
                          >
                            <option value="Always Available">Always Available</option>
                            <option value="Weekdays Only">Weekdays Only</option>
                            <option value="Weekends Only">Weekends Only</option>
                            <option value="Daytime (6 AM - 10 PM)">Daytime (6 AM - 10 PM)</option>
                            <option value="Nighttime (10 PM - 6 AM)">Nighttime (10 PM - 6 AM)</option>
                            <option value="Custom Schedule">Custom Schedule</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-gray-500 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                    </div>

                    {/* 2. Description */}
                    <div>
                      <label
                        htmlFor="description"
                        className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                      >
                        Description
                      </label>
                      <textarea
                        id="description"
                        rows={3}
                        value={formData.description}
                        onChange={(e) => handleInputChange('description', e.target.value)}
                        placeholder="Tell users more about your charger..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-[14px] text-gray-900 placeholder:text-gray-400 resize-y min-h-[86px] transition-colors focus:outline-none focus:border-[#168A53] focus:ring-2 focus:ring-[#168A53]/15"
                      />
                    </div>

                    {/* 3. Upload Photos (Two-Column Dropzone + Preview Thumbnail) */}
                    <div>
                      <span className="block text-[14px] font-semibold text-[#1F2937] mb-1.5">
                        Upload Photos
                      </span>

                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
                        {/* Left Dropzone Box (7 cols on sm+) */}
                        <div
                          onDragOver={(e) => {
                            e.preventDefault();
                            setIsDragging(true);
                          }}
                          onDragLeave={() => setIsDragging(false)}
                          onDrop={handleDrop}
                          onClick={() => fileInputRef.current?.click()}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              fileInputRef.current?.click();
                            }
                          }}
                          className={`sm:col-span-7 h-[126px] rounded-lg border-2 border-dashed flex flex-col items-center justify-center px-4 text-center cursor-pointer transition-all ${
                            isDragging
                              ? 'border-[#168A53] bg-[#168A53]/10'
                              : 'border-gray-300 bg-[#F9FAFB] hover:bg-gray-100/80 hover:border-gray-400'
                          }`}
                        >
                          <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={(e) => handleFilesAdded(e.target.files)}
                            className="hidden"
                          />
                          <CloudUpload className="w-7 h-7 text-gray-500 mb-1.5 stroke-[1.75]" />
                          <p className="text-[13px] font-medium text-gray-600 leading-snug">
                            Drag & drop images here
                            <br />
                            or click to upload
                          </p>
                        </div>

                        {/* Right Image Preview Thumbnail (5 cols on sm+) */}
                        <div className="sm:col-span-5 h-[126px] rounded-lg overflow-hidden border border-gray-200 bg-gray-100 relative group">
                          {uploadedPhotos.length === 0 ? (
                            <>
                              <DefaultChargerPreviewSVG />
                              <span className="absolute bottom-1.5 right-1.5 bg-black/55 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded">
                                Sample Preview
                              </span>
                            </>
                          ) : (
                            <>
                              <img
                                src={uploadedPhotos[0].url}
                                alt={uploadedPhotos[0].name}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removePhoto(uploadedPhotos[0].id);
                                }}
                                title="Remove photo"
                                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                              {uploadedPhotos.length > 1 && (
                                <span className="absolute bottom-1.5 right-1.5 bg-[#168A53] text-white text-[11px] font-semibold px-2 py-0.5 rounded-full shadow">
                                  +{uploadedPhotos.length - 1} more
                                </span>
                              )}
                            </>
                          )}
                        </div>
                      </div>

                      {/* Additional Uploaded Thumbnails Strip (if user uploads > 1 image) */}
                      {uploadedPhotos.length > 1 && (
                        <div className="flex items-center gap-2 mt-2.5 overflow-x-auto pb-1">
                          {uploadedPhotos.slice(1).map((photo) => (
                            <div
                              key={photo.id}
                              className="relative w-14 h-14 rounded-md overflow-hidden border border-gray-200 shrink-0"
                            >
                              <img
                                src={photo.url}
                                alt={photo.name}
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => removePhoto(photo.id)}
                                className="absolute top-0.5 right-0.5 w-4 h-4 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-red-600"
                              >
                                <X className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 4. Primary Action Button */}
                    <div className="pt-1">
                      <button
                        type="submit"
                        className="w-full h-12 rounded-lg bg-[#168A53] hover:bg-[#127345] active:bg-[#0F613A] text-white font-semibold text-[16px] shadow-xs transition-all cursor-pointer focus:outline-none focus:ring-4 focus:ring-[#168A53]/25"
                      >
                        Publish Charger
                      </button>
                    </div>
                  </div>
                </section>
              </div>
            </form>
          </div>
        )}

        {/* SECONDARY VIEW: My Activity (Shows newly published chargers!) */}
        {activeTab === 'My Activity' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-[24px] sm:text-[28px] font-bold text-[#111827]">
                  My Published Chargers
                </h1>
                <p className="text-[14px] text-[#4B5563] mt-1">
                  Manage your active Volt Charge stations and community earnings
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('Publish Charger')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#168A53] hover:bg-[#127345] text-white text-sm font-semibold transition-colors"
              >
                <Zap className="w-4 h-4" />
                <span>+ Publish Another Charger</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {publishedChargers.map((station) => (
                <div
                  key={station.id}
                  className="bg-white rounded-xl border border-gray-200/90 shadow-xs overflow-hidden flex flex-col"
                >
                  <div className="h-44 bg-gray-100 relative">
                    {station.image ? (
                      <img
                        src={station.image}
                        alt={station.chargerName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <DefaultChargerPreviewSVG />
                    )}
                    <span className="absolute top-3 left-3 bg-[#168A53] text-white text-xs font-semibold px-2.5 py-1 rounded-full shadow-xs">
                      {station.status}
                    </span>
                    <span className="absolute top-3 right-3 bg-white/95 text-gray-800 text-xs font-bold px-2.5 py-1 rounded-full shadow-xs">
                      ₹{station.pricePerKwh} / kWh
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-lg font-bold text-gray-900">
                          {station.chargerName}
                        </h3>
                        <span className="text-xs text-gray-400 shrink-0">
                          {station.publishedAt}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 flex items-center gap-1.5 mt-1.5">
                        <MapPin className="w-4 h-4 text-[#168A53] shrink-0" />
                        <span>{station.address}</span>
                      </p>
                      <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                        {station.description}
                      </p>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-md bg-gray-100 text-gray-700">
                          {station.connectorType}
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-[#168A53]/10 text-[#168A53]">
                          {station.chargingPower}
                        </span>
                      </div>
                      <span className="text-gray-500">{station.availability}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECONDARY VIEW: Home or Find Chargers */}
        {(activeTab === 'Home' || activeTab === 'Find Chargers') && (
          <div className="bg-white rounded-xl border border-gray-200/90 p-8 text-center max-w-2xl mx-auto">
            <div className="w-14 h-14 rounded-full bg-[#168A53]/10 text-[#168A53] flex items-center justify-center mx-auto mb-4">
              {activeTab === 'Home' ? (
                <Home className="w-7 h-7" />
              ) : (
                <Search className="w-7 h-7" />
              )}
            </div>
            <h2 className="text-2xl font-bold text-gray-900">
              {activeTab === 'Home'
                ? 'Welcome to Volt Charge'
                : 'Explore Nearby Volt Charge Stations'}
            </h2>
            <p className="text-sm text-gray-600 mt-2 max-w-md mx-auto">
              {activeTab === 'Home'
                ? 'Powering peer-to-peer EV charging across India. Share your home or commercial charger and earn per kWh.'
                : `Currently showing ${publishedChargers.length} verified community charging station(s) available near you.`}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('Publish Charger')}
                className="px-5 py-2.5 rounded-lg bg-[#168A53] hover:bg-[#127345] text-white text-sm font-semibold transition-colors"
              >
                Publish Your Charger
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('My Activity')}
                className="px-5 py-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 text-sm font-semibold transition-colors"
              >
                View My Activity ({publishedChargers.length})
              </button>
            </div>
          </div>
        )}
      </main>

      {/* INTERACTIVE MAP PICKER MODAL */}
      {isMapOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="map-modal-title"
        >
          <div className="bg-white rounded-2xl border border-gray-200 shadow-2xl max-w-xl w-full overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Navigation className="w-5 h-5 text-[#168A53]" />
                <h3 id="map-modal-title" className="font-bold text-gray-900 text-base">
                  Pick Charger Location on Map
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsMapOpen(false)}
                className="p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Interactive Vector Map Canvas */}
              <div
                onClick={handleMapCanvasClick}
                className="relative w-full h-64 rounded-xl overflow-hidden border border-gray-200 bg-[#E8F1EC] cursor-crosshair select-none"
              >
                {/* Stylized City Roads & Parks SVG */}
                <svg viewBox="0 0 500 280" className="w-full h-full object-cover">
                  <rect width="500" height="280" fill="#E9F2ED" />
                  {/* Green Parks */}
                  <rect x="35" y="25" width="110" height="75" rx="14" fill="#CBE5D4" />
                  <rect x="330" y="155" width="135" height="90" rx="18" fill="#CBE5D4" />
                  {/* River / Canal */}
                  <path
                    d="M 420 0 C 400 90, 445 180, 415 280"
                    stroke="#BAE6FD"
                    strokeWidth="22"
                    fill="none"
                  />
                  {/* Grid Roads */}
                  <path
                    d="M 0 75 H 500 M 0 165 H 500 M 0 235 H 500 M 115 0 V 280 M 250 0 V 280 M 365 0 V 280"
                    stroke="#FFFFFF"
                    strokeWidth="9"
                  />
                  {/* Major Highway */}
                  <path
                    d="M 0 210 L 500 55"
                    stroke="#FDE68A"
                    strokeWidth="10"
                  />
                  <path
                    d="M 0 210 L 500 55"
                    stroke="#FFFFFF"
                    strokeWidth="2"
                    strokeDasharray="8 6"
                  />
                </svg>

                {/* Preset Quick-Select Pins */}
                {PRESET_LOCATIONS.map((loc) => (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPinPosition({ x: loc.x, y: loc.y });
                      setTempMapSelection(loc);
                    }}
                    style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                    title={loc.name}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-white border-2 border-[#168A53] shadow hover:scale-125 transition-transform"
                  />
                ))}

                {/* Active Dropped Marker Pin */}
                <div
                  style={{ left: `${pinPosition.x}%`, top: `${pinPosition.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-full pointer-events-none transition-all duration-150"
                >
                  <div className="flex flex-col items-center">
                    <div className="bg-[#168A53] text-white p-1.5 rounded-full shadow-lg ring-4 ring-[#168A53]/25">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="w-2 h-2 bg-[#168A53] rotate-45 -mt-1" />
                  </div>
                </div>

                <span className="absolute bottom-2.5 left-3 bg-white/90 backdrop-blur-xs text-[11px] font-medium text-gray-700 px-2.5 py-1 rounded-md shadow-xs">
                  Click anywhere on the map to drop your charger pin
                </span>
              </div>

              {/* Selected Pin Details */}
              <div className="bg-gray-50 rounded-xl p-3.5 border border-gray-200/80 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#168A53]">
                    Selected Coordinates: {tempMapSelection.coords}
                  </p>
                  <p className="text-sm font-bold text-gray-900 mt-0.5">
                    {tempMapSelection.name}
                  </p>
                  <p className="text-xs text-gray-600 mt-0.5">{tempMapSelection.address}</p>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setIsMapOpen(false)}
                  className="px-4 py-2 rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={confirmMapSelection}
                  className="px-5 py-2 rounded-lg bg-[#168A53] hover:bg-[#127345] text-white text-sm font-semibold shadow-xs"
                >
                  Confirm Location
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}