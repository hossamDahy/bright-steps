import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// حقل إدخال واحد قابل لإعادة الاستخدام: أيقونة اختيارية، وزر إظهار الباسورد تلقائي لو النوع password، ورسالة خطأ.
export default function Field({ icon: Icon, type = 'text', name, error, ...rest }) {
  const [show, setShow] = useState(false);
  const isPassword = type === 'password';
  const id = `field-${name}`;

  return (
    <div className="field">
      <div className={`field__box ${error ? 'field__box--error' : ''} ${Icon ? 'field__box--icon' : ''}`}>
        {Icon && <Icon className="field__icon" size={22} aria-hidden="true" />}
        <input
          id={id}
          name={name}
          type={isPassword && show ? 'text' : type}   // نبدّل النوع علشان نظهر/نخفي الباسورد
          aria-label={rest.placeholder}               // التصميم من غير labels، فبنستخدم الـ placeholder لقارئات الشاشة
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          {...rest}
        />
        {isPassword && (
          <button type="button" className="field__toggle" onClick={() => setShow(!show)}
                  aria-label={show ? 'Hide password' : 'Show password'}>
            {show ? <EyeOff size={22} /> : <Eye size={22} />}
          </button>
        )}
      </div>
      {error && <p id={`${id}-error`} className="field__error" role="alert">{error}</p>}
    </div>
  );
}
