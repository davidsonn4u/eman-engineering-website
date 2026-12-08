import React, { useState, useCallback } from 'react';
import {
  APIProvider,
  Map as GoogleMap,
  AdvancedMarker,
  Pin,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
} from '@vis.gl/react-google-maps';
import { MapPin, ExternalLink, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/emanData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
const EMBED_MAP_URL =
  'https://maps.google.com/maps?q=10%2C%20Ogor%2C%20Igwetakpere%20Interlock%20Street%2C%20Off%20Eclat%20Hotel%2C%20Ughelli%2C%20Delta%20State%2C%20Nigeria&t=m&z=13&output=embed&iwloc=near';

const DIRECT_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=10+Ogor+Igwetakpere+Interlock+Street+Off+Eclat+Hotel+Ughelli+Delta+State+Nigeria';

const EmanMarkerWithInfoWindow: React.FC = () => {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleClose = useCallback(() => setInfoOpen(false), []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_INFO.coordinates}
        title={COMPANY_INFO.name}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <Pin
          background="#FF6700"
          borderColor="#54046A"
          glyphColor="#FFFFFF"
          scale={1.25}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={290} onCloseClick={handleClose}>
          <div className="p-1 text-[#1e2432] space-y-1.5">
            <p className="font-['Montserrat',sans-serif] text-xs font-bold text-[#021343]">
              {COMPANY_INFO.name}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed">
              {COMPANY_INFO.address}
            </p>
            <div className="pt-1 flex items-center justify-between gap-2 text-xs">
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-1 text-[#FF6700] font-semibold hover:underline"
              >
                <Phone className="w-3 h-3" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
              <a
                href={DIRECT_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#54046A] font-semibold hover:underline"
              >
                <span>Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
};

const MapInner: React.FC = () => {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <iframe
        loading="lazy"
        src={EMBED_MAP_URL}
        title={COMPANY_INFO.address}
        aria-label={COMPANY_INFO.address}
        className="w-full h-full border-0"
      />
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={COMPANY_INFO.coordinates}
      defaultZoom={14}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <EmanMarkerWithInfoWindow />
    </GoogleMap>
  );
};

export const LocationMap: React.FC<{ heightClass?: string }> = ({
  heightClass = 'h-[360px]',
}) => {
  return (
    <section aria-label="Company Office Location Map" className="w-full bg-slate-100 relative">
      <div className={`w-full ${heightClass} relative`}>
        {MAPS_API_KEY ? (
          <APIProvider
            apiKey={MAPS_API_KEY}
            libraries={['marker']}
            language="en"
            region="NG"
          >
            <MapInner />
          </APIProvider>
        ) : (
          <iframe
            loading="lazy"
            src={EMBED_MAP_URL}
            title={COMPANY_INFO.address}
            aria-label={COMPANY_INFO.address}
            className="w-full h-full border-0"
          />
        )}

        {/* Quick location overlay badge at bottom-left */}
        <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-sm border border-slate-200 shadow-md rounded px-4 py-2.5 absolute bottom-4 left-4 max-w-md z-10">
          <MapPin className="w-4 h-4 text-[#FF6700] shrink-0" aria-hidden="true" />
          <div className="text-xs text-[#1e2432]">
            <span className="font-semibold block">{COMPANY_INFO.shortName} — Ughelli Office</span>
            <span className="text-slate-600 line-clamp-1">{COMPANY_INFO.address}</span>
          </div>
          <a
            href={DIRECT_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 text-xs font-semibold text-[#FF6700] hover:text-[#54046A] whitespace-nowrap inline-flex items-center gap-1"
          >
            <span>Open Map</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>
    </section>
  );
};
