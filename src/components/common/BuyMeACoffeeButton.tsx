import Image from "next/image"

import Button from "./Button"
import { GeneralLinks } from "@/utils/constants"
import ImgBMCLogo from "@/assets/images/bmc_logo.png"

interface BuyMeACoffeeButtonPropsType {
  className?: string
}

export default function BuyMeACoffeeButton({ className = "" }: BuyMeACoffeeButtonPropsType) {
  return (
    <Button
      href={GeneralLinks.buyMeACoffeeURL}
      target="_blank"
      className={`${className} w-full rounded-full border-[#b39b03] bg-[#ffdd04] font-bold sm:w-72 sm:max-w-md`}>
      <div className="flex items-center">
        <Image src={ImgBMCLogo} alt="BMC Logo" className="w-8 select-none" />
        <p className="ml-2 text-sm text-neutral-900 sm:text-base">Buy me a coffee</p>
      </div>
    </Button>
  )
}
