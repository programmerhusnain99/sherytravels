import { COUNTRY_CODES } from "@/data/countryCodes";
import { inputClasses } from "@/components/form/formStyles";

/**
 * Phone input with a compact country-code selector (UK default). The code
 * select is a fixed-width field; the number input flexes to fill the rest and
 * uses `min-w-0` so it never overflows its row. The selected dial code is
 * submitted as `code` alongside the `phone` number.
 */
export function PhoneField({
  id,
  required = false,
  placeholder = "121 000 0000",
  baseClass = inputClasses,
}: {
  id?: string;
  required?: boolean;
  placeholder?: string;
  /** Base field styling, so the field can match different form skins. */
  baseClass?: string;
}) {
  return (
    <div className="flex gap-2">
      <select
        name="code"
        aria-label="Country code"
        defaultValue="+44"
        className={`${baseClass} !w-[86px] flex-none appearance-none px-1.5 text-center`}
      >
        {COUNTRY_CODES.map((c) => (
          <option key={c.name} value={c.code}>
            {c.flag} {c.code}
          </option>
        ))}
      </select>
      <input
        id={id}
        name="phone"
        type="tel"
        required={required}
        placeholder={placeholder}
        className={`${baseClass} min-w-0 flex-1`}
      />
    </div>
  );
}
