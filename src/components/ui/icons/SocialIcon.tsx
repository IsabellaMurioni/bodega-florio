import Icon, { type IconProps } from './Icon';

/** Line camera (Instagram-like), for the social links. */
function SocialIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.6" cy="7.4" r="0.6" />
    </Icon>
  );
}

export default SocialIcon;
