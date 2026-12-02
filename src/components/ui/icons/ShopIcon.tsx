import Icon, { type IconProps } from './Icon';

/** Line storefront with an awning, for the vinoteca. */
function ShopIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 10v10h16V10" />
      <path d="M3 10h18l-1.5-5h-15z" />
      <path d="M10 20v-5h4v5" />
    </Icon>
  );
}

export default ShopIcon;
