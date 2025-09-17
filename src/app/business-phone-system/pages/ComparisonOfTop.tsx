import Dialpad from '@/app/assets/icons/Dialpad'
import Goto from '@/app/assets/icons/Goto'
import Logo from '@/app/assets/icons/Logo'
import RingCentral from '@/app/assets/icons/RingCentral'
import Vonage from '@/app/assets/icons/Vonage'
import React from 'react'

const ComparisonOfTop = () => {
  const providers = [Logo, RingCentral, Vonage, Goto, Dialpad]

  const features = [
    { name: 'VoIP Calling', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Call Forwarding & Transfer', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Call Recording', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Voicemail Transcription', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Auto Attendant (IVR)', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Mobile & Web Apps', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Number Portability', values: ['Yes', 'Yes', 'No', 'Yes', 'Yes'] },
    { name: 'AI Reports', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Sentiment Analysis', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Call Queue', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Power Dialer', values: ['Yes', 'Yes', 'No', 'Yes', 'Yes'] },
    { name: 'Call Analytics & Reporting', values: ['Yes', 'Yes', 'Yes', 'Yes', 'Yes'] },
    { name: 'Real-Time Dashboard', values: ['Yes', 'No', 'No', 'No', 'No'] },
    { name: 'Free Local Number (US/Canada)', values: ['Yes', 'No', 'No', 'No', 'No'] },
    { name: 'Starting Price (Per User/Month)', values: ['$15', '$30', '$19.99', '$29', '$27'] },
  ]

  return (
    <div className="py-16 px-4 max-w-7xl mx-auto">
      <h1 className="text-[#000A1F] text-2xl md:text-4xl font-medium text-center">
        Comparison of Top Virtual Business Phone Systems
      </h1>

      <div className="overflow-x-auto mt-8">
        <div className="inline-block min-w-full align-middle">
          <div className="flex md:grid md:grid-cols-[1.2fr_repeat(5,1fr)] border-b border-[#E5E7EB] bg-[#ECECEC]">
            <div className="min-w-[180px] md:min-w-0 flex items-center py-4 pl-3 text-sm text-[#5F6062] font-medium">
              Feature
            </div>
            <div className="flex md:contents">
              {providers.map((Provider, i) => (
                <div
                  key={i}
                  className="min-w-[140px] md:min-w-0 flex items-center py-4 px-3"
                >
                  <Provider />
                </div>
              ))}
            </div>
          </div>

          {features.map((feature, idx) => (
            <div
              key={idx}
              className="flex md:grid md:grid-cols-[1.2fr_repeat(5,1fr)] border-b border-[#E5E7EB]"
            >
              <div className="min-w-[180px] md:min-w-0 py-3 pl-3 text-sm text-[#31343A] font-medium">
                {feature.name}
              </div>
              <div className="flex md:contents">
                {feature.values.map((val, i) => (
                  <div
                    key={i}
                    className="min-w-[140px] md:min-w-0 py-3 px-3 text-sm text-[#31343A] "
                  >
                    {val}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ComparisonOfTop
