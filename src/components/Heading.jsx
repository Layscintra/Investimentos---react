export function Heading({ children }) {
  let color = 'purple'; // padrão roxo

  if (typeof children === 'string') {
    if (children.includes('Lucro')) {
      color = 'blue';
    } else if (children.includes('Prejuízo')) {
      color = 'red';
    }
  }

  return <h1 style={{ color, textAlign: 'center' }}>{children}</h1>;
}