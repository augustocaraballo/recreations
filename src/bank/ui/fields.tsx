import { useId, type ReactNode } from 'react'
import { cn } from '@/system/lib/utils'

// The bank app's form controls (app-banco.md §3), in their initial state: empty and
// read-only, since nothing is typed in any piece.

type InputProps = {
  label: string
  type?: 'text' | 'password'
  // Text inside the field, left of the value (the phone's country code), in primary.
  prefix?: string
  // A control inside the field, on the right (the password's eye).
  trailing?: ReactNode
  // Its layer name in the screen's Figma file (see ScreenLayout), as data-node.
  node?: string
}

// Floating label: it sits inside the empty field like a placeholder; with focus or a
// value it moves up onto the top border, over a white patch that interrupts the border.
// The input's placeholder is a single space so `:placeholder-shown` means "empty".
export function Input({ label, type = 'text', prefix, trailing, node }: InputProps) {
  const id = useId()
  return (
    <div data-node={node} className="relative flex h-12 items-center gap-2 rounded-control border border-gray-4 bg-white px-4 focus-within:border-accent">
      {prefix && <span className="w-8 shrink-0 text-bank-body text-primary">{prefix}</span>}
      <input
        id={id}
        type={type}
        placeholder=" "
        readOnly
        tabIndex={-1}
        className="peer h-full min-w-0 flex-1 bg-transparent text-bank-body outline-none"
      />
      <label
        htmlFor={id}
        className={cn(
          'pointer-events-none absolute top-1/2 -translate-y-1/2 bg-white px-1 text-bank-body text-gray-7 transition-all duration-150 motion-reduce:transition-none',
          'peer-focus:top-0 peer-focus:left-3 peer-focus:text-bank-small',
          'peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:left-3 peer-not-placeholder-shown:text-bank-small',
          // Resting, the label lines up with the value: after the prefix when there is one.
          prefix ? 'left-[52px]' : 'left-3',
        )}
      >
        {label}
      </label>
      {trailing}
    </div>
  )
}

type CheckboxProps = {
  // [before, link, after]: the middle part links the policy. It opens nothing; the
  // bank's site provides the policy.
  text: string[]
  node?: string
}

// Each checkbox in its own gray 1 box; stack them with 8 px between boxes.
export function Checkbox({ text: [before, link, after], node }: CheckboxProps) {
  return (
    <span data-node={node} className="flex items-start gap-3 rounded-control bg-gray-1 p-4 text-bank-small">
      <span className="size-5 shrink-0 rounded-mark border border-gray-4 bg-white" />
      <span>
        {before}
        <span className="text-primary underline underline-offset-2">{link}</span>
        {after}
      </span>
    </span>
  )
}

// One digit of the verification code.
export function OtpDigit() {
  return <span className="h-16 w-14 rounded-control border border-gray-4 bg-white" />
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn('rounded-card border border-gray-3 bg-white p-4', className)}>{children}</div>
}
