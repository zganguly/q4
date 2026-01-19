import useForm from './useForm';
import type { FormErrors } from './types';
import './UserForm.css';

type UserFormValues = {
  id?: number;
  name: string;
  email: string;
  age?: number | null;
  phone?: string | null;
};

function UserForm() {
  const validateUser = (values: UserFormValues): FormErrors<UserFormValues> => {
    const errors: FormErrors<UserFormValues> = {};
    
    if (!values.name || values.name.trim() === '') {
      errors.name = 'Name is required';
    } else if (values.name.length < 2) {
      errors.name = 'Name must be at least 2 characters';
    }
    
    if (!values.email || values.email.trim() === '') {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errors.email = 'Please enter a valid email address';
    }
    
    if (values.age !== null && values.age !== undefined) {
      const ageNum = values.age;
      if (isNaN(ageNum) || ageNum < 0 || ageNum > 150) {
        errors.age = 'Please enter a valid age';
      }
    }
    
    if (values.phone !== null && values.phone !== undefined && values.phone !== '') {
      const phoneStr = String(values.phone).replace(/\D/g, '');
      if (phoneStr.length < 10) {
        errors.phone = 'Please enter a valid phone number';
      }
    }
    
    return errors;
  };

  const { values, errors, touched, isValid, handleChange, handleBlur, handleSubmit } = useForm<UserFormValues>(
    {
      name: '',
      email: '',
      age: null,
      phone: null,
    },
    validateUser
  );

  const onSubmit = (formValues: UserFormValues) => {
    alert('Form submitted successfully!\n\n' + JSON.stringify(formValues, null, 2));
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">User Registration</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="form">
          <div className="form-group">
            <label htmlFor="name" className="form-label">
              Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              className={`form-input ${touched.name && errors.name ? 'error' : ''}`}
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name', (val) => {
                if (!val || val.trim() === '') return 'Name is required';
                if (val.length < 2) return 'Name must be at least 2 characters';
                return '';
              })}
              placeholder="Enter your full name"
            />
            {touched.name && errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Email <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              className={`form-input ${touched.email && errors.email ? 'error' : ''}`}
              value={values.email}
              onChange={(e) => handleChange('email', e.target.value)}
              onBlur={() => handleBlur('email', (val) => {
                if (!val || val.trim() === '') return 'Email is required';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return 'Please enter a valid email address';
                return '';
              })}
              placeholder="Enter your email"
            />
            {touched.email && errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="age" className="form-label">Age</label>
            <input
              type="number"
              id="age"
              className={`form-input ${touched.age && errors.age ? 'error' : ''}`}
              value={values.age || ''}
              onChange={(e) => handleChange('age', e.target.value ? parseInt(e.target.value) : null)}
              onBlur={() => handleBlur('age', (val) => {
                if (val !== null && val !== undefined) {
                  const ageNum = val;
                  if (isNaN(ageNum) || ageNum < 0 || ageNum > 150) {
                    return 'Please enter a valid age';
                  }
                }
                return '';
              })}
              placeholder="Enter your age"
              min="0"
              max="150"
            />
            {touched.age && errors.age && (
              <span className="error-message">{errors.age}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">Phone</label>
            <input
              type="tel"
              id="phone"
              className={`form-input ${touched.phone && errors.phone ? 'error' : ''}`}
              value={values.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
              onBlur={() => handleBlur('phone', (val) => {
                if (val !== null && val !== undefined && val !== '') {
                  const phoneStr = String(val).replace(/\D/g, '');
                  if (phoneStr.length < 10) {
                    return 'Please enter a valid phone number';
                  }
                }
                return '';
              })}
              placeholder="Enter your phone number"
            />
            {touched.phone && errors.phone && (
              <span className="error-message">{errors.phone}</span>
            )}
          </div>

          <button
            type="submit"
            className={`submit-button ${isValid ? 'enabled' : 'disabled'}`}
            disabled={!isValid}
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default UserForm;
