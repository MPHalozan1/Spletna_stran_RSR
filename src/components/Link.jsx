import { useRouter } from '../context/routerContext.js';

export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  const handleClick = (e) => {
    if (
      e.button === 0 &&
      !e.metaKey &&
      !e.ctrlKey &&
      !e.shiftKey &&
      !e.altKey
    ) {
      e.preventDefault();
      if (typeof onClick === 'function') {
        onClick(e);
      }
      navigate(to);
    }
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
