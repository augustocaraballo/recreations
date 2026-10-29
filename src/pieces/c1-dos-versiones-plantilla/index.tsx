import type { ComponentType } from 'react'
import { BankScope, type BankId } from '@/bank/BankScope'
import { Scaled } from '@/bank/Scaled'
import { ScreenOffer, ScreenTerminals } from '@/bank/screens'
import { banks } from '@/data/app-banco'
import { t } from '@/i18n'

export const frame = { height: 700, variant: 'field' } as const

// The form block with air around it, cut from the 1280 × 800 screen: no stepper, no brand
// panel. Both blocks are 480 wide (x 160–640, their max-width), so 30 px each side;
// ScreenTerminals' block (y 122–710) is the tallest, with 43 above and 44 below. The same
// crop for both keeps Norte's shorter block centered, as on the real screen. Two crops
// fill the field between 32 px of padding and a 48 px gap: 464 wide, ×116/135 (≈0.859).
// 675 high is a multiple of 135, so the crop is a whole 464 × 580:
// 32 + 44 of names + 12 + 580 + 32 = the frame's 700.
const crop = { x: 130, y: 79, width: 540, height: 675 }
const cropWidth = 464

const sides: { bank: BankId; product: string; Screen: ComponentType }[] = [
  { bank: 'cardinal', product: t.twoVersions.cardinal, Screen: ScreenTerminals },
  { bank: 'norte', product: t.twoVersions.norte, Screen: ScreenOffer },
]

// A comparison sheet straight on the blue field (pieces/c1-dos-versiones-plantilla.md): the
// offer step of the same template in two apps, each named in the site's font. Radius 20
// is Augusto's Figma value, off our scale: only this sheet uses it.
export default function DosVersionesPlantilla() {
  return (
    <div className="flex gap-12 p-8">
      {sides.map(({ bank, product, Screen }) => (
        <section key={bank} className="flex flex-col gap-3">
          <div className="flex flex-col font-site">
            <h2 className="text-heading-md text-white">{product}</h2>
            <p className="text-body text-white/75">{banks[bank].name}</p>
          </div>
          <BankScope bank={bank}>
            <div className="overflow-hidden rounded-[20px] bg-white">
              <Scaled width={cropWidth} crop={crop}>
                <Screen />
              </Scaled>
            </div>
          </BankScope>
        </section>
      ))}
    </div>
  )
}
