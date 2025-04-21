// Define the props interface for the ServiceCheckbox component
interface ServiceCheckboxProps {
  id: string
  label: string
  checked: boolean
  onChange: () => void
}

export function ServiceCheckbox({ id, label, checked, onChange }: ServiceCheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-center space-x-2 cursor-pointer">
      <div className="relative flex items-center">
        {/* Hidden native checkbox for accessibility */}
        <input type="checkbox" id={id} checked={checked} onChange={onChange} className="sr-only" />

        {/* Custom checkbox styling */}
        <div
          className={`w-4 h-4 border ${
            checked ? "bg-text-color border-text-color" : "border-gray-300"
          } rounded flex items-center justify-center`}
        >
          {checked && (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-3 h-3"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
      </div>
      <span className="text-sm text-text-color">{label}</span>
    </label>
  )
}
