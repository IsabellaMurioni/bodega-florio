import Icon, { type IconProps } from './Icon';

/** Line envelope, for email links. */
function MailIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </Icon>
  );
}

export default MailIcon;
