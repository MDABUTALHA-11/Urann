import React, { useEffect, useRef } from 'react'
import { Sparkles } from 'lucide-react'

/**
 * Google AdSense Friendly Responsive Slot Component
 * Follows Google AdSense Program Policies:
 * - Clear "Advertisement" / "Sponsored Resource" labeling
 * - No deceptive layouts or overlapping clickable elements
 * - Standard IAB container sizes (Responsive, Leaderboard 728x90, Large Rectangle 336x280)
 * - Safe script execution with fallback preview placeholder in dev/preview mode
 */
export default function AdSenseSlot({
  slotId = '1234567890',
  format = 'auto',
  adClient = 'ca-pub-XXXXXXXXXXXXXXXX',
  style = {},
  variant = 'horizontal', // 'horizontal' | 'infeed' | 'sidebar' | 'card'
  label = 'Sponsored Resource / Advertisement'
}) {
  const adRef = useRef(null)

  useEffect(() => {
    try {
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        window.adsbygoogle.push({})
      }
    } catch {
      // Ignore Adsbygoogle already loaded or ad blocker errors safely
    }
  }, [])

  return (
    <div className={`adsense-outer-container adsense-${variant}`}>
      <div className="adsense-header-tag">
        <span className="adsense-sponsor-indicator" />
        <span className="adsense-label-text">{label}</span>
      </div>

      <div className="adsense-ad-box" style={style}>
        {/* Real Google AdSense Script Tag */}
        <ins
          ref={adRef}
          className="adsbygoogle"
          style={{ display: 'block', minHeight: variant === 'horizontal' ? '90px' : '250px', ...style }}
          data-ad-client={adClient}
          data-ad-slot={slotId}
          data-ad-format={format}
          data-full-width-responsive="true"
        />

        {/* Clean AdSense Policy-Compliant Visual Preview for Unrendered / AdBlocker State */}
        <div className="adsense-native-preview">
          <div className="adsense-preview-badge">
            <Sparkles size={14} className="text-amber-500" />
            <span>Google AdSense Slot #{slotId.slice(-4) || '7890'}</span>
          </div>
          <div className="adsense-preview-body">
            <p className="adsense-preview-headline">Verified Higher Education & Global Fellowship Support</p>
            <p className="adsense-preview-sub">
              Access official university financial aid portals, certified IELTS / GRE preparation vouchers, and certified document attestation guidance.
            </p>
          </div>
          <span className="adsense-preview-btn">Educational Directory</span>
        </div>
      </div>
    </div>
  )
}
