import toast, { Toaster } from 'react-hot-toast';
import css from './SearchBar.module.css';

interface SearchBarProps {
  onSubmit: (query: string) => void;
}

const SearchBar = ({ onSubmit }: SearchBarProps) => {
  const handleFormAction = (formData: FormData) => {
    const query = formData.get('query') as string;
    const trimmedQuery = query ? query.trim() : '';

    if (!trimmedQuery) {
      toast.error('Please enter a search query!');
      return;
    }

    onSubmit(trimmedQuery);
  };

  return (
    <header className={css.header}>
      <Toaster position="top-right" />
      <form action={handleFormAction} className={css.form}>
        <input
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
      </form>
    </header>
  );
};

export default SearchBar;