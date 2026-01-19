import useForm from './useForm';
import type { FormErrors } from './types';
import './UserForm.css';

type ProductFormValues = {
  id?: number;
  name: string;
  price: number;
  description: string;
  category: string;
  stock?: number | null;
};

function ProductForm() {
  const validateProduct = (values: ProductFormValues): FormErrors<ProductFormValues> => {
    const errors: FormErrors<ProductFormValues> = {};
    
    if (!values.name || values.name.trim() === '') {
      errors.name = 'Product name is required';
    } else if (values.name.length < 3) {
      errors.name = 'Product name must be at least 3 characters';
    }
    
    if (!values.price || values.price <= 0) {
      errors.price = 'Price must be greater than 0';
    }
    
    if (!values.description || values.description.trim() === '') {
      errors.description = 'Description is required';
    } else if (values.description.length < 10) {
      errors.description = 'Description must be at least 10 characters';
    }
    
    if (!values.category || values.category.trim() === '') {
      errors.category = 'Category is required';
    }
    
    if (values.stock !== null && values.stock !== undefined && values.stock !== '') {
      const stockNum = typeof values.stock === 'string' ? parseInt(values.stock) : values.stock;
      if (isNaN(stockNum) || stockNum < 0) {
        errors.stock = 'Stock must be a positive number';
      }
    }
    
    return errors;
  };

  const { values, errors, touched, isValid, handleChange, handleBlur, handleSubmit } = useForm<ProductFormValues>(
    {
      name: '',
      price: 0,
      description: '',
      category: '',
      stock: null,
    },
    validateProduct
  );

  const onSubmit = (formValues: ProductFormValues) => {
    alert('Product submitted successfully!\n\n' + JSON.stringify(formValues, null, 2));
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">Product Registration</h2>
        <form onSubmit={handleSubmit(onSubmit)} className="form">
          <div className="form-group">
            <label htmlFor="product-name" className="form-label">
              Product Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="product-name"
              className={`form-input ${touched.name && errors.name ? 'error' : ''}`}
              value={values.name}
              onChange={(e) => handleChange('name', e.target.value)}
              onBlur={() => handleBlur('name', (val) => {
                if (!val || val.trim() === '') return 'Product name is required';
                if (val.length < 3) return 'Product name must be at least 3 characters';
                return '';
              })}
              placeholder="Enter product name"
            />
            {touched.name && errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="price" className="form-label">
              Price <span className="required">*</span>
            </label>
            <input
              type="number"
              id="price"
              step="0.01"
              className={`form-input ${touched.price && errors.price ? 'error' : ''}`}
              value={values.price}
              onChange={(e) => handleChange('price', parseFloat(e.target.value) || 0)}
              onBlur={() => handleBlur('price', (val) => {
                if (!val || val <= 0) return 'Price must be greater than 0';
                return '';
              })}
              placeholder="Enter price"
              min="0"
            />
            {touched.price && errors.price && (
              <span className="error-message">{errors.price}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="description" className="form-label">
              Description <span className="required">*</span>
            </label>
            <textarea
              id="description"
              className={`form-input ${touched.description && errors.description ? 'error' : ''}`}
              value={values.description}
              onChange={(e) => handleChange('description', e.target.value)}
              onBlur={() => handleBlur('description', (val) => {
                if (!val || val.trim() === '') return 'Description is required';
                if (val.length < 10) return 'Description must be at least 10 characters';
                return '';
              })}
              placeholder="Enter product description"
              rows={4}
            />
            {touched.description && errors.description && (
              <span className="error-message">{errors.description}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="category" className="form-label">
              Category <span className="required">*</span>
            </label>
            <input
              type="text"
              id="category"
              className={`form-input ${touched.category && errors.category ? 'error' : ''}`}
              value={values.category}
              onChange={(e) => handleChange('category', e.target.value)}
              onBlur={() => handleBlur('category', (val) => {
                if (!val || val.trim() === '') return 'Category is required';
                return '';
              })}
              placeholder="Enter category"
            />
            {touched.category && errors.category && (
              <span className="error-message">{errors.category}</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="stock" className="form-label">Stock</label>
            <input
              type="number"
              id="stock"
              className={`form-input ${touched.stock && errors.stock ? 'error' : ''}`}
              value={values.stock || ''}
              onChange={(e) => handleChange('stock', e.target.value ? parseInt(e.target.value) : null)}
              onBlur={() => handleBlur('stock', (val) => {
                if (val !== null && val !== undefined && val !== '') {
                  const stockNum = typeof val === 'string' ? parseInt(val) : val;
                  if (isNaN(stockNum) || stockNum < 0) {
                    return 'Stock must be a positive number';
                  }
                }
                return '';
              })}
              placeholder="Enter stock quantity"
              min="0"
            />
            {touched.stock && errors.stock && (
              <span className="error-message">{errors.stock}</span>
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

export default ProductForm;
