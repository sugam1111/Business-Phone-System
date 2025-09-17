import Hubspot from '@/app/assets/icons/Hubspot';
import Krispchat from '@/app/assets/icons/Krispchat';
import Leadheed from '@/app/assets/icons/Leadheed';
import Mailchimp from '@/app/assets/icons/Mailchimp';
import Pabbly from '@/app/assets/icons/Pabbly';
import Pipedrive from '@/app/assets/icons/Pipedrive';
import PlusInte from '@/app/assets/icons/PlusInte';
import Salesforce from '@/app/assets/icons/Salesforce';
import Zapier from '@/app/assets/icons/Zapier';
import Zendesk from '@/app/assets/icons/Zendesk';
import React from 'react';


interface IntegrationItem {
  img: React.ReactNode;
  title: string;
  description?: string; 
}

const Integration: React.FC = () => {
  const integrations: IntegrationItem[] = [
    { img: <Zapier />, title: 'Zapier', description: 'Automation' },
    { img: <Pipedrive />, title: 'Pipedrive', description: 'CRM' },
    { img: <Pabbly />, title: 'Pabbly Connect', description: 'Automation' },
    { img: <Leadheed />, title: 'LeadHeed', description: 'CRM' },
    { img: <Hubspot />, title: 'HubSpot', description: 'CRM' },
    { img: <Salesforce />, title: 'Salesforce', description: 'CRM' },
    { img: <Mailchimp />, title: 'Mailchimp', description: 'Marketing' },
    { img: <Krispchat />, title: 'Krispchat', description: 'Sales Automation' },
    { img: <Zendesk />, title: 'Zendesk', description: 'Helpdesk' },
  ];

  return (
    <div
      className="rounded-[20px] max-w-[1224px] flex flex-col items-center mx-4 lg:mx-auto my-20 px-4"
      style={{ background: 'linear-gradient(180deg, #003399 0%, #00143D 100%)' }}
    >
      <div className="max-w-[844px] mt-[67px]">
        <h1 className="text-2xl font-bold text-center text-[#E5EAF5] mb-2">
          CRM Integration for Workflow Automation
        </h1>
        <p className="text-[#E5EAF5] text-center text-sm">
          Integrating Calilio with your favorite CRM software, automation tool, or a business app to
          enhance business communication as well as improve workspace productivity.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mx-auto justify-center items-center mt-10">
        {integrations.map((item, index) => (
          <div
            key={index}
            className="w-fit border border-[#a3a6ad] m-[5px] rounded-[14px] bg-[#F0F3F9BF]"
          >
            <div className="flex items-center gap-[14px] rounded-[14px] text-black shadow m-[5px] border bg-white border-[#a3a6ad] py-[10px] px-[14px] min-h-[64px]">
              <div className="flex items-center justify-center">{item.img}</div>
              <div>
                <h3 className="font-medium text-[16px] leading-[100%] whitespace-nowrap">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="text-[14px] text-[#5F6062]">{item.description}</p>
                )}
              </div>
            </div>
          </div>
        ))}

        <div className="w-fit border border-[#a3a6ad] m-[5px] rounded-[14px] bg-[#F0F3F9BF]">
          <div className="flex items-center gap-[14px] rounded-[14px] text-black shadow m-[5px] border bg-white border-[#a3a6ad] py-[10px] px-[14px] min-h-[64px]">
            <div className="flex items-center justify-center">
              <PlusInte />
            </div>
            <div>
              <h3 className="font-medium text-[16px] leading-[100%] whitespace-nowrap">
                Request Integration
              </h3>
            </div>
          </div>
        </div>
      </div>

      <button className="w-fit mx-auto my-[48px] h-[48px] py-[14px] px-[36px] rounded-[8px] border bg-transparent text-[#E5EAF5] text-[14px]">
        View All Integration
      </button>
    </div>
  );
};

export default Integration;
