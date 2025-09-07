'use client';
import React from 'react';
import {Icon} from '@iconify/react';
import Link from 'next/link';
const Breadcrumb = ({title, items}) => {
  return (
    <div className="theme-component d-flex flex-wrap align-items-center justify-content-between gap-3 mb-24">
      <h6 className="fw-semibold mb-0">{title}</h6>
      <ul className="d-flex align-items-center gap-2">
        <li className="fw-medium">
          <Link href="/dashboard" className="d-flex align-items-center gap-1 hover-text-primary">
            <Icon icon="solar:home-smile-angle-outline" className="icon text-lg" />
            Dashboard
          </Link>
        </li>
        {items &&
          items.map((item, index) => (
            <React.Fragment key={index}>
              <li> - </li>
              <li className="fw-medium">
                {item.href === '#' ? (
                  item.label
                ) : (
                  <Link href={item.href} className="hover-text-primary">
                    {item.label}
                  </Link>
                )}
              </li>
            </React.Fragment>
          ))}
        {!items && (
          <>
            <li> - </li>
            <li className="fw-medium">{title}</li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Breadcrumb;
