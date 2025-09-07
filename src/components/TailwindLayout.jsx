import React from 'react';

// Container Component (replaces Bootstrap container)
const Container = ({
  children,
  size = 'full', // full, xl, lg, md, sm
  className = '',
  ...props
}) => {
  const sizeClasses = {
    full: 'w-full',
    xl: 'max-w-7xl mx-auto',
    lg: 'max-w-6xl mx-auto',
    md: 'max-w-4xl mx-auto',
    sm: 'max-w-2xl mx-auto',
  };

  return (
    <div
      className={`px-4 sm:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Row Component (replaces Bootstrap row)
const Row = ({
  children,
  gap = 4,
  align = 'stretch', // start, center, end, stretch
  justify = 'start', // start, center, end, between, around, evenly
  className = '',
  ...props
}) => {
  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  return (
    <div
      className={`flex flex-wrap ${alignClasses[align]} ${justifyClasses[justify]} gap-${gap} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Column Component (replaces Bootstrap col-*)
const Col = ({
  children,
  xs,
  sm,
  md,
  lg,
  xl,
  auto = false,
  className = '',
  ...props
}) => {
  let classes = [];

  if (auto) {
    classes.push('flex-1');
  } else {
    // Default to full width on mobile
    classes.push('w-full');

    // Responsive widths
    if (xs) classes.push(`w-${xs}/12`);
    if (sm) classes.push(`sm:w-${sm}/12`);
    if (md) classes.push(`md:w-${md}/12`);
    if (lg) classes.push(`lg:w-${lg}/12`);
    if (xl) classes.push(`xl:w-${xl}/12`);
  }

  return (
    <div className={`${classes.join(' ')} ${className}`} {...props}>
      {children}
    </div>
  );
};

// Card Component (replaces Bootstrap card)
const Card = ({
  children,
  hover = true,
  shadow = 'sm',
  className = '',
  ...props
}) => {
  const shadowClasses = {
    none: 'shadow-none',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl',
  };

  const hoverClass = hover
    ? 'hover:shadow-md transition-shadow duration-200'
    : '';

  return (
    <div
      className={`bg-white rounded-lg border border-gray-200 ${shadowClasses[shadow]} ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Card Header
const CardHeader = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`px-6 py-4 border-b border-gray-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Card Body
const CardBody = ({ children, className = '', ...props }) => {
  return (
    <div className={`px-6 py-4 ${className}`} {...props}>
      {children}
    </div>
  );
};

// Card Footer
const CardFooter = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`px-6 py-4 border-t border-gray-200 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Flexbox utilities
const Flex = ({
  children,
  direction = 'row', // row, col, row-reverse, col-reverse
  wrap = false,
  align = 'stretch', // start, center, end, stretch, baseline
  justify = 'start', // start, center, end, between, around, evenly
  gap = 0,
  className = '',
  ...props
}) => {
  const directionClasses = {
    row: 'flex-row',
    col: 'flex-col',
    'row-reverse': 'flex-row-reverse',
    'col-reverse': 'flex-col-reverse',
  };

  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
    baseline: 'items-baseline',
  };

  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  const wrapClass = wrap ? 'flex-wrap' : '';
  const gapClass = gap ? `gap-${gap}` : '';

  return (
    <div
      className={`flex ${directionClasses[direction]} ${wrapClass} ${alignClasses[align]} ${justifyClasses[justify]} ${gapClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

// Button Group Component
const ButtonGroup = ({ children, className = '', ...props }) => {
  return (
    <div
      className={`inline-flex rounded-md shadow-sm ${className}`}
      role="group"
      {...props}
    >
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child;

        const isFirst = index === 0;
        const isLast = index === React.Children.count(children) - 1;

        let roundingClasses = '';
        if (isFirst && isLast) {
          roundingClasses = 'rounded-md';
        } else if (isFirst) {
          roundingClasses = 'rounded-l-md';
        } else if (isLast) {
          roundingClasses = 'rounded-r-md';
        }

        return React.cloneElement(child, {
          className: `${
            child.props.className || ''
          } ${roundingClasses} -ml-px first:ml-0`.trim(),
        });
      })}
    </div>
  );
};

export {
  Container,
  Row,
  Col,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Flex,
  ButtonGroup,
};
