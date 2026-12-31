import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Building2, ExternalLink, MapPin, Navigation } from 'lucide-react';

const OFFICES = [
  {
    id: 'operational',
    badge: 'Operational Office',
    name: 'Krishna Business Park Mukund',
    address:
      'Plot Kx14, Thane - Belapur Rd, Ramu Limaje Nagar, Digha, Navi Mumbai, Maharashtra 400708',
    coords: [19.1807, 72.9944],
    pinColor: '#386CFE',
    badgeClass: 'bg-[#eff4ff] text-[#386CFE] border-[#386CFE]/20',
    ringClass: 'ring-[#386CFE] border-[#386CFE]',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Krishna+Business+Park+Mukund+Plot+Kx14+Thane+Belapur+Rd+Ramu+Limaje+Nagar+Digha+Navi+Mumbai+Maharashtra+400708',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Krishna+Business+Park+Mukund+Plot+Kx14+Thane+Belapur+Rd+Ramu+Limaje+Nagar+Digha+Navi+Mumbai+Maharashtra+400708',
  },
  {
    id: 'head',
    badge: 'Head Office',
    name: 'Acenna Technology Solutions Private Limited',
    address:
      '4th Floor, Lentin Chamber, 2A, Dalal St, Kala Ghoda, Fort, Mumbai, Maharashtra 400001, India',
    coords: [18.9297, 72.8336],
    pinColor: '#102B78',
    badgeClass: 'bg-[#eef1f8] text-[#102B78] border-[#102B78]/20',
    ringClass: 'ring-[#102B78] border-[#102B78]',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Acenna+Technology+Solutions+Private+Limited+4th+Floor+Lentin+Chamber+2A+Dalal+St+Kala+Ghoda+Fort+Mumbai+Maharashtra+400001',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Acenna+Technology+Solutions+Private+Limited+4th+Floor+Lentin+Chamber+2A+Dalal+St+Kala+Ghoda+Fort+Mumbai+Maharashtra+400001',
  },
];

function createPinIcon(color, label) {
  return L.divIcon({
    className: 'acenna-map-pin',
    html: `
      <div style="position:relative;display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);pointer-events:auto;">
        <div style="background:${color};color:#fff;font-size:11px;font-weight:600;white-space:nowrap;padding:3px 8px;border-radius:9999px;box-shadow:0 4px 12px rgba(15,23,42,0.22);margin-bottom:4px;font-family:Inter,system-ui,sans-serif;">
          ${label}
        </div>
        <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 4px 8px rgba(15,23,42,0.3));">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 11.4 16 24 16 24s16-12.6 16-24C32 7.163 24.837 0 16 0z" fill="${color}"/>
          <circle cx="16" cy="16" r="6.5" fill="#ffffff"/>
        </svg>
      </div>
    `,
    iconSize: [0, 0],
    iconAnchor: [0, 0],
    popupAnchor: [0, -56],
  });
}

export default function OfficesSection() {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef({});
  const [activeOffice, setActiveOffice] = useState(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 19,
    }).addTo(map);

    const bounds = L.latLngBounds([]);

    OFFICES.forEach((office) => {
      bounds.extend(office.coords);

      const popupContent = `
        <div style="font-family:Inter,system-ui,sans-serif;min-width:210px;max-width:250px;">
          <div style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:${office.pinColor};margin-bottom:4px;">
            ${office.badge}
          </div>
          <div style="font-size:13.5px;font-weight:700;color:#111827;margin-bottom:4px;line-height:1.3;">
            ${office.name}
          </div>
          <div style="font-size:12px;color:#4b5563;line-height:1.45;margin-bottom:8px;">
            ${office.address}
          </div>
          <a href="${office.directionsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:4px;font-size:12px;font-weight:600;color:#386CFE;text-decoration:none;">
            Get Directions &rarr;
          </a>
        </div>
      `;

      const marker = L.marker(office.coords, {
        icon: createPinIcon(office.pinColor, office.badge),
        title: `${office.badge} — ${office.name}`,
      })
        .addTo(map)
        .bindPopup(popupContent);

      marker.on('click', () => {
        setActiveOffice(office.id);
      });

      markersRef.current[office.id] = marker;
    });

    map.fitBounds(bounds, { padding: [70, 50], maxZoom: 12 });
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = {};
    };
  }, []);

  const focusOffice = (office) => {
    setActiveOffice(office.id);
    if (!mapRef.current) return;
    mapRef.current.flyTo(office.coords, 15, { duration: 0.9 });
    const marker = markersRef.current[office.id];
    if (marker) {
      setTimeout(() => {
        marker.openPopup();
      }, 450);
    }
  };

  const showBothOffices = () => {
    setActiveOffice(null);
    if (!mapRef.current) return;
    const bounds = L.latLngBounds(OFFICES.map((o) => o.coords));
    mapRef.current.closePopup();
    mapRef.current.flyToBounds(bounds, { padding: [70, 50], maxZoom: 12, duration: 0.8 });
  };

  return (
    <section className="bg-white py-14 lg:py-16 border-t border-gray-100">
      <div className="mx-[20px]">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Visit Our Offices
          </h2>
          <p className="text-gray-600 text-base">
            We welcome business enquiries and visitors at our operational and head offices.
          </p>
        </div>

        {/* Two Office Addresses: Left = Operational, Right = Head Office */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {OFFICES.map((office) => {
            const isActive = activeOffice === office.id;
            return (
              <div
                key={office.id}
                role="button"
                tabIndex={0}
                onClick={() => focusOffice(office)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    focusOffice(office);
                  }
                }}
                className={`rounded-2xl bg-gray-50 p-6 sm:p-7 border transition-all cursor-pointer text-left ${
                  isActive
                    ? `ring-2 ${office.ringClass} bg-white shadow-[0_18px_40px_-8px_rgba(56,108,254,0.38)]`
                    : 'border-blue-100 shadow-[0_10px_30px_-8px_rgba(56,108,254,0.22)] hover:border-[#386CFE]/45 hover:shadow-[0_16px_38px_-8px_rgba(56,108,254,0.34)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] px-3 py-1 rounded-full border ${office.badgeClass}`}
                  >
                    <Building2 className="w-3.5 h-3.5" />
                    {office.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-500">
                    <MapPin className="w-3.5 h-3.5" style={{ color: office.pinColor }} />
                    Show on map
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                  {office.name}
                </h3>
                <p className="text-gray-600 text-sm sm:text-[15px] leading-relaxed mb-5">
                  {office.address}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href={office.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#386CFE] hover:text-[#2558e8] transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    Get Directions &rarr;
                  </a>
                  <a
                    href={office.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open in Maps
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Single Combined Map Pointing to Both Offices */}
        <div className="relative z-0 isolate rounded-2xl overflow-hidden border border-blue-100 shadow-[0_14px_40px_-10px_rgba(16,43,120,0.28)] bg-slate-100">
          <div
            ref={mapContainerRef}
            className="w-full h-[380px] sm:h-[440px]"
            aria-label="Map showing Acenna Operational Office in Navi Mumbai and Head Office in Fort, Mumbai"
          />
          <div className="absolute top-3 right-3 z-[400] flex items-center gap-2">
            <button
              type="button"
              onClick={showBothOffices}
              className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-gray-800 hover:text-[#386CFE] text-xs font-semibold px-3.5 py-2 rounded-full border border-blue-100 shadow-[0_8px_24px_-6px_rgba(56,108,254,0.35)] cursor-pointer transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#386CFE]" />
              Show Both Offices
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
