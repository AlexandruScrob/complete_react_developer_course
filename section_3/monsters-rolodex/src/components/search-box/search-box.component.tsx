import { ChangeEvent } from "react";

// NOTE: the import is mostly for us, the css applies to the entire website!
import "./search-box.styles.css";

// interface ISearchBoxProps {
//   className: string;
//   //placeholder?: string | null; // optional property
//   placeholder: string;
// }

// interface ISearchBoxProps { // overload
//   onChangeHandler: (a: string) => void;
// }

type SearchboxProps = {
  className: string;
  placeholder?: string;
  //onChangeHandler: ChangeEventHandler;
  //onChangeHandler: ChangeEventHandler<HTMLInputElement>;
  onChangeHandler: (event: ChangeEvent<HTMLInputElement>) => void;
};

const SearchBox = ({
  className,
  placeholder,
  onChangeHandler,
}: SearchboxProps) => (
  <input
    className={`search-box ${className}`}
    type="search"
    placeholder={placeholder}
    onChange={onChangeHandler}
  />
);

export default SearchBox;
