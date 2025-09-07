'use client';
import React, {useEffect, useState} from 'react';
import {Icon} from '@iconify/react/dist/iconify.js';
import {usePathname} from 'next/navigation';
import ThemeToggleButton from '../helper/ThemeToggleButton';
import Link from 'next/link';
import {useAuth} from '../hooks/useApi';
import {getInitials} from '../lib/utils';

const MasterLayout = ({children}) => {
  let pathname = usePathname();
  let [sidebarActive, seSidebarActive] = useState(false);
  let [mobileMenu, setMobileMenu] = useState(false);
  const location = usePathname(); // Hook to get the current route
  const {logout, user} = useAuth();

  const handleLogout = async (e) => {
    e.preventDefault();
    await logout();
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleDropdownClick = (event) => {
      event.preventDefault();
      const clickedLink = event.currentTarget;
      const clickedDropdown = clickedLink.closest('.dropdown');

      if (!clickedDropdown) return;

      const isActive = clickedDropdown.classList.contains('open');

      // Close all dropdowns
      const allDropdowns = document.querySelectorAll('.sidebar-menu .dropdown');
      allDropdowns.forEach((dropdown) => {
        dropdown.classList.remove('open');
        const submenu = dropdown.querySelector('.sidebar-submenu');
        if (submenu) {
          submenu.style.maxHeight = '0px'; // Collapse submenu
        }
      });

      // Toggle the clicked dropdown
      if (!isActive) {
        clickedDropdown.classList.add('open');
        const submenu = clickedDropdown.querySelector('.sidebar-submenu');
        if (submenu) {
          submenu.style.maxHeight = `${submenu.scrollHeight}px`; // Expand submenu
        }
      }
    };

    // Attach click event listeners to all dropdown triggers
    const dropdownTriggers = document.querySelectorAll('.sidebar-menu .dropdown > a, .sidebar-menu .dropdown > Link');

    dropdownTriggers.forEach((trigger) => {
      trigger.addEventListener('click', handleDropdownClick);
    });

    const openActiveDropdown = () => {
      const allDropdowns = document.querySelectorAll('.sidebar-menu .dropdown');
      allDropdowns.forEach((dropdown) => {
        const submenuLinks = dropdown.querySelectorAll('.sidebar-submenu li a');
        submenuLinks.forEach((link) => {
          if (link.getAttribute('href') === location || link.getAttribute('to') === location) {
            dropdown.classList.add('open');
            const submenu = dropdown.querySelector('.sidebar-submenu');
            if (submenu) {
              submenu.style.maxHeight = `${submenu.scrollHeight}px`; // Expand submenu
            }
          }
        });
      });
    };

    // Open the submenu that contains the active route
    openActiveDropdown();

    // Cleanup event listeners on unmount
    return () => {
      dropdownTriggers.forEach((trigger) => {
        trigger.removeEventListener('click', handleDropdownClick);
      });
    };
  }, [location.pathname]);

  let sidebarControl = () => {
    seSidebarActive(!sidebarActive);
  };

  let mobileMenuControl = () => {
    setMobileMenu(!mobileMenu);
  };

  return (
    <section className={mobileMenu ? 'overlay active' : 'overlay ' + 'theme-component'}>
      {/* sidebar */}
      <aside className={sidebarActive ? 'sidebar active ' : mobileMenu ? 'sidebar sidebar-open' : 'sidebar'}>
        <button onClick={mobileMenuControl} type="button" className="sidebar-close-btn">
          <Icon icon="radix-icons:cross-2" />
        </button>
        <div className="sidebar-logo">
          <Link href="/" className="pt-3">
            <div className="flex items-center gap-3">
              <img src="assets/images/logo.png" alt="site logo" className="light-logo w-40 !h-12 object-cover" />
              <div className="flex flex-col !pb-2 !pr-3">
                <span className="text-xl font-bold text-primary-600 leading-tight">Growth</span>
                <span className="text-sm font-semibold text-gray-700 leading-tight">Sales</span>
              </div>
            </div>
          </Link>
        </div>
        <div className="sidebar-menu-area">
          <ul className="sidebar-menu" id="sidebar-menu">
            <li>
              <Link href="/dashboard" className={pathname === '/dashboard' ? 'active-page' : ''}>
                <Icon icon="solar:home-smile-angle-outline" className="menu-icon" />
                <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link href="/campaigns" className={pathname === '/campaigns' ? 'active-page' : ''}>
                <Icon icon="solar:medal-star-outline" className="menu-icon" />
                <span>Campaigns</span>
              </Link>
            </li>
            <li>
              <Link href="/offers" className={pathname === '/offers' ? 'active-page' : ''}>
                <Icon icon="solar:gift-outline" className="menu-icon" />
                <span>Offers</span>
              </Link>
            </li>
            <li>
              <Link href="/traffic-sources" className={pathname === '/traffic-sources' ? 'active-page' : ''}>
                <Icon icon="solar:traffic-outline" className="menu-icon" />
                <span>Traffic Sources</span>
              </Link>
            </li>
            <li>
              <Link href="/affiliate-networks" className={pathname === '/affiliate-networks' ? 'active-page' : ''}>
                <Icon icon="solar:link-outline" className="menu-icon" />
                <span>Affiliate Networks</span>
              </Link>
            </li>
            <li>
              <Link href="/landers" className={pathname === '/landers' ? 'active-page' : ''}>
                <Icon icon="solar:document-outline" className="menu-icon" />
                <span>Landers</span>
              </Link>
            </li>
            <li>
              <Link href="/reports" className={pathname === '/reports' ? 'active-page' : ''}>
                <Icon icon="solar:document-text-outline" className="menu-icon" />
                <span>Reports</span>
              </Link>
            </li>
            {/* <li>
              <Link href="/statistics" className={pathname === '/statistics' ? 'active-page' : ''}>
                <Icon icon="solar:chart-outline" className="menu-icon" />
                <span>Statistics</span>
              </Link>
            </li> */}
            <li>
              <Link href="/conversions" className={pathname === '/conversions' ? 'active-page' : ''}>
                <Icon icon="solar:target-outline" className="menu-icon" />
                <span>Conversions</span>
              </Link>
            </li>
            <li>
              <Link href="/ab-testing" className={pathname === '/ab-testing' ? 'active-page' : ''}>
                <Icon icon="solar:test-tube-outline" className="menu-icon" />
                <span>A/B Testing</span>
              </Link>
            </li>
            {/* <li>
              <Link href="/audiences" className={pathname === '/audiences' ? 'active-page' : ''}>
                <Icon icon="solar:users-group-rounded-outline" className="menu-icon" />
                <span>Audiences</span>
              </Link>
            </li> */}
            {/* <li>
              <Link href="/link-builder" className={pathname === '/link-builder' ? 'active-page' : ''}>
                <Icon icon="solar:link-outline" className="menu-icon" />
                <span>Link Builder</span>
              </Link>
            </li> */}
            {/* <li>
              <Link href="/fraud-detection" className={pathname === '/fraud-detection' ? 'active-page' : ''}>
                <Icon icon="solar:shield-warning-outline" className="menu-icon" />
                <span>Fraud Detection</span>
              </Link>
            </li> */}
            <li>
              <Link href="/settings" className={pathname === '/settings' ? 'active-page' : ''}>
                <Icon icon="solar:settings-outline" className="menu-icon" />
                <span>Settings</span>
              </Link>{' '}
            </li>
            <li>
              <Link href="/wallet" className={pathname === '/wallet' ? 'active-page' : ''}>
                <Icon icon="solar:wallet-outline" className="menu-icon" />
                <span>Wallet</span>
              </Link>
            </li>
          </ul>
        </div>
      </aside>

      <main className={sidebarActive ? 'dashboard-main active' : 'dashboard-main'}>
        <div className="navbar-header">
          <div className="row align-items-center justify-content-between">
            <div className="col-auto">
              <div className="d-flex flex-wrap align-items-center gap-4">
                <button type="button" className="sidebar-toggle" onClick={sidebarControl}>
                  {sidebarActive ? (
                    <Icon icon="iconoir:arrow-right" className="icon text-2xl non-active" />
                  ) : (
                    <Icon icon="heroicons:bars-3-solid" className="icon text-2xl non-active " />
                  )}
                </button>
                <button onClick={mobileMenuControl} type="button" className="sidebar-mobile-toggle">
                  <Icon icon="heroicons:bars-3-solid" className="icon" />
                </button>
                <form className="navbar-search">
                  <input type="text" name="search" placeholder="Search" />
                  <Icon icon="ion:search-outline" className="icon" />
                </form>
              </div>
            </div>
            <div className="col-auto">
              <div className="d-flex flex-wrap align-items-center gap-3">
                {/* ThemeToggleButton */}
                <ThemeToggleButton />
                <div className="dropdown d-none d-sm-inline-block">
                  <button
                    className="has-indicator w-40-px h-40-px bg-neutral-200 rounded-circle d-flex justify-content-center align-items-center"
                    type="button"
                    data-bs-toggle="dropdown">
                    <Icon icon="cil:language" className="text-primary-light text-xl" />
                  </button>
                  <div className="dropdown-menu to-top dropdown-menu-sm">
                    <div className="py-12 px-16 radius-8 bg-primary-50 d-flex align-items-center justify-content-between gap-2">
                      <div>
                        <h6 className="text-lg text-primary-light fw-semibold mb-0">Choose Your Language</h6>
                      </div>
                    </div>
                    <div className="max-h-400-px overflow-y-auto scroll-sm pe-8">
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="english">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag1.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">English</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="language" id="english" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="japan">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag2.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">Japan</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="language" id="japan" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="france">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag3.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">France</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="crypto" id="france" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="germany">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag4.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">Germany</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="crypto" id="germany" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="korea">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag5.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">South Korea</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="crypto" id="korea" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="bangladesh">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag6.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">Bangladesh</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="crypto" id="bangladesh" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between mb-16">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="india">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag7.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">India</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="crypto" id="india" />
                      </div>
                      <div className="form-check style-check d-flex align-items-center justify-content-between">
                        <label className="form-check-label line-height-1 fw-medium text-secondary-light" htmlFor="canada">
                          <span className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                            <img
                              src="assets/images/flags/flag8.png"
                              alt=""
                              className="w-36-px h-36-px bg-success-subtle text-success-main rounded-circle flex-shrink-0"
                            />
                            <span className="text-md fw-semibold mb-0">Canada</span>
                          </span>
                        </label>
                        <input className="form-check-input" type="radio" name="crypto" id="canada" />
                      </div>
                    </div>
                  </div>
                </div>
                {/* Message dropdown end */}
                <div className="dropdown">
                  <button
                    className="has-indicator w-40-px h-40-px bg-neutral-200 rounded-circle d-flex justify-content-center align-items-center"
                    type="button"
                    data-bs-toggle="dropdown">
                    <Icon icon="iconoir:bell" className="text-primary-light text-xl" />
                  </button>
                  <div className="dropdown-menu to-top dropdown-menu-lg p-0">
                    <div className="m-16 py-12 px-16 radius-8 bg-primary-50 mb-16 d-flex align-items-center justify-content-between gap-2">
                      <div>
                        <h6 className="text-lg text-primary-light fw-semibold mb-0">Notifications</h6>
                      </div>
                      <span className="text-primary-600 fw-semibold text-lg w-40-px h-40-px rounded-circle bg-base d-flex justify-content-center align-items-center">
                        05
                      </span>
                    </div>
                    <div className="max-h-400-px overflow-y-auto scroll-sm pe-4">
                      <Link href="#" className="px-24 py-12 d-flex align-items-start gap-3 mb-2 justify-content-between">
                        <div className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                          <span className="w-44-px h-44-px bg-success-subtle text-success-main rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
                            <Icon icon="bitcoin-icons:verify-outline" className="icon text-xxl" />
                          </span>
                          <div>
                            <h6 className="text-md fw-semibold mb-4">Congratulations</h6>
                            <p className="mb-0 text-sm text-secondary-light text-w-200-px">
                              Your profile has been Verified. Your profile has been Verified
                            </p>
                          </div>
                        </div>
                        <span className="text-sm text-secondary-light flex-shrink-0">23 Mins ago</span>
                      </Link>
                      <Link href="#" className="px-24 py-12 d-flex align-items-start gap-3 mb-2 justify-content-between bg-neutral-50">
                        <div className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                          <span className="w-44-px h-44-px bg-success-subtle text-success-main rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
                            <img src="assets/images/notification/profile-1.png" alt="" />
                          </span>
                          <div>
                            <h6 className="text-md fw-semibold mb-4">Ronald Richards</h6>
                            <p className="mb-0 text-sm text-secondary-light text-w-200-px">You can stitch between artboards</p>
                          </div>
                        </div>
                        <span className="text-sm text-secondary-light flex-shrink-0">23 Mins ago</span>
                      </Link>
                      <Link href="#" className="px-24 py-12 d-flex align-items-start gap-3 mb-2 justify-content-between">
                        <div className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                          <span className="w-44-px h-44-px bg-info-subtle text-info-main rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
                            AM
                          </span>
                          <div>
                            <h6 className="text-md fw-semibold mb-4">Arlene McCoy</h6>
                            <p className="mb-0 text-sm text-secondary-light text-w-200-px">Invite you to prototyping</p>
                          </div>
                        </div>
                        <span className="text-sm text-secondary-light flex-shrink-0">23 Mins ago</span>
                      </Link>
                      <Link href="#" className="px-24 py-12 d-flex align-items-start gap-3 mb-2 justify-content-between bg-neutral-50">
                        <div className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                          <span className="w-44-px h-44-px bg-success-subtle text-success-main rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
                            <img src="assets/images/notification/profile-2.png" alt="" />
                          </span>
                          <div>
                            <h6 className="text-md fw-semibold mb-4">Annette Black</h6>
                            <p className="mb-0 text-sm text-secondary-light text-w-200-px">Invite you to prototyping</p>
                          </div>
                        </div>
                        <span className="text-sm text-secondary-light flex-shrink-0">23 Mins ago</span>
                      </Link>
                      <Link href="#" className="px-24 py-12 d-flex align-items-start gap-3 mb-2 justify-content-between">
                        <div className="text-black hover-bg-transparent hover-text-primary d-flex align-items-center gap-3">
                          <span className="w-44-px h-44-px bg-info-subtle text-info-main rounded-circle d-flex justify-content-center align-items-center flex-shrink-0">
                            DR
                          </span>
                          <div>
                            <h6 className="text-md fw-semibold mb-4">Darlene Robertson</h6>
                            <p className="mb-0 text-sm text-secondary-light text-w-200-px">Invite you to prototyping</p>
                          </div>
                        </div>
                        <span className="text-sm text-secondary-light flex-shrink-0">23 Mins ago</span>
                      </Link>
                    </div>
                    <div className="text-center py-12 px-16">
                      <Link href="#" className="text-primary-600 fw-semibold text-md">
                        See All Notification
                      </Link>
                    </div>
                  </div>
                </div>
                {/* Notification dropdown end */}
                <div className="dropdown">
                  <button className="d-flex justify-content-center align-items-center rounded-circle" type="button" data-bs-toggle="dropdown">
                    <div className="w-40-px h-40-px bg-primary-600 text-white rounded-circle d-flex justify-content-center align-items-center fw-bold text-lg">
                      {getInitials(user?.name || 'Guest User')}
                    </div>
                  </button>
                  <div className="dropdown-menu to-top dropdown-menu-sm">
                    <div className="py-12 px-16 radius-8 bg-primary-50 d-flex align-items-center justify-content-between gap-2">
                      <div>
                        <h6 className="text-lg text-primary-light fw-semibold mb-2">{user?.name || 'Guest User'}</h6>
                      </div>
                      <button type="button" className="hover-text-danger">
                        <Icon icon="radix-icons:cross-1" className="icon text-xl" />
                      </button>
                    </div>
                    <ul className="to-top-list">
                      <li>
                        <Link
                          className="dropdown-item text-black px-0 py-8 hover-bg-transparent hover-text-primary d-flex align-items-center gap-3"
                          href="/view-profile">
                          <Icon icon="solar:user-linear" className="icon text-xl" /> My Profile
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item text-black px-0 py-8 hover-bg-transparent hover-text-primary d-flex align-items-center gap-3"
                          href="/subscriptions">
                          <Icon icon="solar:card-outline" className="icon text-xl" /> Subscriptions
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item text-black px-0 py-8 hover-bg-transparent hover-text-primary d-flex align-items-center gap-3"
                          href="/email">
                          <Icon icon="tabler:message-check" className="icon text-xl" /> Inbox
                        </Link>
                      </li>
                      <li>
                        <Link
                          className="dropdown-item text-black px-0 py-8 hover-bg-transparent hover-text-primary d-flex align-items-center gap-3"
                          href="/company">
                          <Icon icon="icon-park-outline:setting-two" className="icon text-xl" />
                          Setting
                        </Link>
                      </li>
                      <li>
                        <button
                          onClick={handleLogout}
                          className="dropdown-item text-black px-0 py-8 hover-bg-transparent hover-text-danger d-flex align-items-center gap-3 w-100 border-0 bg-transparent">
                          <Icon icon="lucide:power" className="icon text-xl" /> Log Out
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
                {/* Profile dropdown end */}
              </div>
            </div>
          </div>
        </div>

        {/* dashboard-main-body */}
        <div className="dashboard-main-body">{children}</div>

        {/* Footer section */}
        <footer className="d-footer">
          <div className="row align-items-center justify-content-between">
            <div className="col-auto">
              <p className="mb-0">© 2025 Growth Sales. All Rights Reserved.</p>
            </div>
            <div className="col-auto">
              <p className="mb-0">
                Made by <span className="text-primary-600">Growth Sales Team</span>
              </p>
            </div>
          </div>
        </footer>
      </main>
    </section>
  );
};

export default MasterLayout;
