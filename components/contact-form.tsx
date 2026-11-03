import React from 'react'
import House03Icon from "@hugeicons/core-free-icons/House03Icon";
import {HugeiconsIcon} from "@hugeicons/react";
import {Envelope, PhoneArrowUpFreeIcons,HouseFreeIcons,Phone} from "@hugeicons/core-free-icons";
const info = [
    {
        title: "Visit us",
        description: "Experience bespoke travel planning at our Nairobi headquarters.",
        link: "Kenyatta Avenue, CBD, Nairobi, Kenya",
        icon: <HugeiconsIcon icon={House03Icon} />
    },
    {
        title: "Speak with us",
        description: "Connect directly with our dedicated East Africa travel specialists.",
        link: "+254 700 000 000",
        icon: <HugeiconsIcon icon={Phone} />
    },
    {
        title: "Write to us",
        description: "Send us your bespoke safari or holiday inquiry anytime.",
        link: "info@fruitfulnesstravel.com",
        icon: <HugeiconsIcon icon={Envelope} />
    }
]

interface CardProps {
    title:string,
    description:string,
    link:string,
    icon:React.ReactNode
}

const Card = ({title,description,link,icon}:CardProps) => {
  return (
      <div className={'flex flex-col items-center justify-center gap-2 p-7 bg-neutral-700/30 rounded-4xl '}>
          <div className="bg-neutral-700/30 size-24 rounded-full flex items-center justify-center">
              {icon}
          </div>
          <h3 className={'text-lg font-bold'}>{title}</h3>
          <p className={'text-sm'}>{description}</p>
          <a href={link} className={'text-blue-500'}>{link}</a>
      </div>
  )
}
const ContactForm = () => {
    return (
        <div className={'grid grid-cols-1 md:grid-cols-3 gap-4'}>
            {info.map((item,index) => <Card key={index} {...item}/>)}
        </div>
    )
}
export default ContactForm
