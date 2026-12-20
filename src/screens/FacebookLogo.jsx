import React from 'react';
import Svg, { Path } from 'react-native-svg';

export function FacebookLogo({ size = 20 }) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
    >
      <Path
        fill="#1877F2"
        d="M24 0C10.75 0 0 10.75 0 24c0 11.98 8.78 21.92 20.25 23.72V30.94h-6.1V24h6.1v-5.29c0-6.02 3.58-9.36 9.08-9.36 2.63 0 5.38.47 5.38.47v5.91h-3.03c-2.98 0-3.91 1.85-3.91 3.75V24h6.65l-1.06 6.94h-5.59v16.78C39.22 45.92 48 35.98 48 24 48 10.75 37.25 0 24 0z"
      />
    </Svg>
  );
}
