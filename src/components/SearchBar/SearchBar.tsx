import { Formik, Form, Field } from 'formik';
import css from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

interface FormValues {
  query: string;
}

const SearchBar = ({ onSubmit }: SearchBarProps) => {
  const initialValues: FormValues = { query: '' };

  const handleSubmit = (values: FormValues) => {
    const trimmedQuery = values.query.trim();
    if (!trimmedQuery) return;
    onSubmit(trimmedQuery);
  };

  return (
    <header className={css.header}>
      <Formik initialValues={initialValues} onSubmit={handleSubmit}>
        <Form className={css.form}>
          <Field
            name="query"
            type="text"
            autoComplete="off"
            autoFocus
            placeholder="Search movies..."
            className={css.input}
          />
          <button type="submit" className={css.button}>
            Search
          </button>
        </Form>
      </Formik>
    </header>
  );
};

export default SearchBar;