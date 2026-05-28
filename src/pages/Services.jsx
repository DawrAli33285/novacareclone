import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";



const iconStyle = { width: 40, height: 40, flexShrink: 0 };

const IconBilling = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M50.327 4H25.168a6.007 6.007 0 0 0-6 6v5.11h-8.375a3.154 3.154 0 0 0-3.12 3.18v5.47a1 1 0 0 0 .724.961 3.204 3.204 0 0 1 0 6.097 1 1 0 0 0-.724.962v5.49a3.154 3.154 0 0 0 3.12 3.18H34.5c-2.147 8.057 9.408 12.135 12.77 4.441a1 1 0 0 0-1.841-.779 4.778 4.778 0 1 1-4.403-6.636c1.039-.159 2.453 1.082 3.063-.225.449-1.37-1.383-1.598-2.336-1.734V31.8a1 1 0 0 0-.72-.96 3.21 3.21 0 0 1 0-6.11 1 1 0 0 0 .72-.96v-5.48a3.154 3.154 0 0 0-3.12-3.18H21.168V10a4.004 4.004 0 0 1 4-4h3.21l1.24 3.066a3.982 3.982 0 0 0 3.708 2.503h8.826a3.984 3.984 0 0 0 3.71-2.503L47.1 6h3.228a4.004 4.004 0 0 1 4 4v1.6a1 1 0 0 0 2 0V10a6.007 6.007 0 0 0-6-6ZM38.633 17.11a1.153 1.153 0 0 1 1.12 1.18v4.792a5.234 5.234 0 0 0 0 9.405V35.6a6.789 6.789 0 0 0-4.333 2.85H10.793a1.153 1.153 0 0 1-1.12-1.18v-4.8a5.232 5.232 0 0 0 0-9.401V18.29a1.153 1.153 0 0 1 1.12-1.18Zm5.375-8.793a1.994 1.994 0 0 1-1.856 1.252h-8.826a1.991 1.991 0 0 1-1.854-1.252l-.934-2.312H44.94Z" fill="currentColor"/>
      <path d="M55.327 14.6a1 1 0 0 0-1 1V54a4.004 4.004 0 0 1-4 4H25.168a4.004 4.004 0 0 1-4-4V43.45a1 1 0 0 0-2 0V54a6.007 6.007 0 0 0 6 6h25.16a6.007 6.007 0 0 0 6-6V15.6a1 1 0 0 0-1-1Z" fill="currentColor"/>
      <path d="M41.185 54.52a1 1 0 0 0 0-2h-6.891a1 1 0 0 0 0 2ZM24.713 28.383a.853.853 0 1 1-.835 1.028.998.998 0 0 0-1.184-.775c-1.765.61-.18 2.94 1.017 3.265-.271 1.919 2.27 1.926 2-.003a2.852 2.852 0 0 0-.998-5.515.851.851 0 1 1 .821-1.084 1 1 0 0 0 1.926-.54 2.857 2.857 0 0 0-1.749-1.893v-.518a1 1 0 0 0-2 0v.521a2.852 2.852 0 0 0 1.002 5.514Z" fill="currentColor"/>
      <path d="M24.713 36.43a9.092 9.092 0 0 0 9.082-9.082c-.499-12.047-17.666-12.045-18.163 0a9.092 9.092 0 0 0 9.08 9.082Zm0-16.163a7.09 7.09 0 0 1 7.082 7.081c-.371 9.388-13.793 9.387-14.163 0a7.09 7.09 0 0 1 7.08-7.081ZM46.413 37.53l-4.757 4.757-1.68-1.68a1 1 0 0 0-1.413 1.415l2.386 2.386a1 1 0 0 0 1.414 0l5.464-5.464a1 1 0 0 0-1.414-1.414Z" fill="currentColor"/>
    </g>
  </svg>
);

const IconEligibility = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="m57.936 58.647-4.47-11.871a9.542 9.542 0 0 0-5.914-5.693l-7.659-2.609-1.944-2.116v-2.62a13.043 13.043 0 0 0 4.739-5.175 14.256 14.256 0 0 0 3.237.14 2.909 2.909 0 0 0 2.905-2.906v-5.382a2.895 2.895 0 0 0-1.495-2.523 13.84 13.84 0 0 0-2.807-7.777 1 1 0 0 0-1.597 1.205 11.879 11.879 0 0 1 2.386 6.19c-.012-.01-2.017.036-1.987-.023-4.064-11.113-18.668-11.126-22.702.024h-1.875c.73-9.938 13.556-14.987 21.539-8.81a1 1 0 0 0 1.196-1.605c-9.394-7.24-24.311-1.02-24.754 10.758a2.895 2.895 0 0 0-1.566 2.561v5.382a2.909 2.909 0 0 0 2.905 2.906c.4-.042 2.932.115 3.213-.122a12.843 12.843 0 0 0 4.542 5.038v2.757l-1.825 2.184-7.553 2.521a9.547 9.547 0 0 0-5.917 5.695l-4.47 11.871a1.008 1.008 0 0 0 .935 1.352H49.97a1 1 0 0 0 0-2H36.123l-2.985-7.876 2.014-2.491 2.009 1.746a1.007 1.007 0 0 0 1.643-.594l1.322-8.118 6.785 2.312a7.549 7.549 0 0 1 4.682 4.504L55.555 58H53.97a1 1 0 0 0 0 2H57a1.007 1.007 0 0 0 .936-1.353zm-13.77-39.136h1.759a.906.906 0 0 1 .905.904v5.382a.906.906 0 0 1-.905.906h-1.759zm-24.334 7.192h-1.759a.906.906 0 0 1-.905-.906v-5.382a.906.906 0 0 1 .905-.904h1.76s.038 5.959 0 7.192zm12.146-15.6a10.16 10.16 0 0 1 9.15 6.288L38.85 18.43a4.677 4.677 0 0 1-4.986-.747 6.633 6.633 0 0 0-7.78-.736l-3.91 2.325c1.2-4.704 5.135-8.169 9.803-8.169zM21.832 23.168V21.8l5.273-3.133a4.632 4.632 0 0 1 5.433.51 6.72 6.72 0 0 0 7.15 1.07l2.098-.957a12.113 12.113 0 0 1 .38 2.98c-.464 14.245-18.826 15.065-20.334.9zM35.95 34.706v1.718l-3.968 5.464-4.153-5.473v-1.78a11.242 11.242 0 0 0 8.12.071zm-9.164 3.643 3.852 5.075-3.771 3.28-1.206-7.008zM8.444 58l3.96-10.516a7.551 7.551 0 0 1 4.681-4.505l6.724-2.245 1.387 8.06a1.007 1.007 0 0 0 1.641.585l2.01-1.746 2.013 2.491L27.875 58zm25.54 0h-3.97L32 52.763zm-1.985-9.65-1.642-2.03 1.642-1.428 1.642 1.427zm5.12-1.658-3.772-3.28 3.693-5.085 1.224 1.332z" fill="currentColor"/>
    </g>
  </svg>
);

const IconClaim = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M35.719 21.413a1 1 0 0 0-1.586 1.218 15.554 15.554 0 0 1 1.806 3.012h-6.1a19.93 19.93 0 0 0-3.417-8.42 15.637 15.637 0 0 1 5.012 2.652 1 1 0 0 0 1.245-1.565 17.676 17.676 0 1 0-11.002 31.51c14.511.067 22.936-16.94 14.042-28.407zm.966 6.23a15.507 15.507 0 0 1 .001 8.994h-6.533a35.942 35.942 0 0 0-.001-8.995zM29.84 38.635h6.102a15.688 15.688 0 0 1-9.534 8.447 19.91 19.91 0 0 0 3.432-8.447zm-1.402-6.491a34.461 34.461 0 0 1-.292 4.492h-12.94a34.731 34.731 0 0 1 .001-8.995h12.938a34.461 34.461 0 0 1 .293 4.503zm-6.812-15.67c2.533-.006 5.021 3.488 6.193 9.168H15.535c1.138-5.63 3.672-9.12 6.092-9.168zm-4.683.734a19.903 19.903 0 0 0-3.429 8.434H7.417a15.707 15.707 0 0 1 9.527-8.434zM6 32.149a15.682 15.682 0 0 1 .671-4.507h6.53a35.936 35.936 0 0 0 0 8.995H6.67A15.558 15.558 0 0 1 6 32.15zm1.413 6.487h6.1a19.912 19.912 0 0 0 3.43 8.446 15.69 15.69 0 0 1-9.53-8.446zm8.118 0h12.29c-2.589 12.171-9.703 12.166-12.29 0zM16.844 8.31H38.91a8.42 8.42 0 0 1 8.4 8.106l-2.018-2.018a1 1 0 0 0-1.414 1.414l3.74 3.74a1 1 0 0 0 1.414 0l3.74-3.74a1 1 0 0 0-1.413-1.414l-2.048 2.047A10.421 10.421 0 0 0 38.911 6.31H16.844a1 1 0 0 0 0 2zM50.105 44.448a1 1 0 0 0-1.413 0l-3.74 3.74a1 1 0 1 0 1.413 1.414l2.018-2.018a8.419 8.419 0 0 1-8.4 8.107H17.916a1 1 0 0 0 0 2h22.067a10.42 10.42 0 0 0 10.401-10.136l2.048 2.047a1 1 0 0 0 1.413-1.414zM58.589 27.13a1 1 0 0 0-1.694 1.062 7.174 7.174 0 1 1-2.549-2.453 1 1 0 1 0 .992-1.736 9.2 9.2 0 1 0-4.545 17.195c7.082.128 11.668-8.14 7.796-14.068z" fill="currentColor"/>
      <path d="M49.754 34.379a1.001 1.001 0 0 0-1.238-.682c-1.769.767.123 2.972 1.275 3.302a1 1 0 1 0 2-.024 3.075 3.075 0 0 0-1-5.975 1.078 1.078 0 1 1 1.053-1.306 1 1 0 0 0 1.187.77c1.894-.7-.034-3.134-1.24-3.463a1 1 0 1 0-2 .024 3.075 3.075 0 0 0 1 5.975 1.079 1.079 0 1 1-1.037 1.379z" fill="currentColor"/>
    </g>
  </svg>
);

const IconAR = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M59 47.487h-1.81v-27.61a5.223 5.223 0 0 0-5-5.409h-3.71a1 1 0 0 0 0 2h3.71a3.228 3.228 0 0 1 3 3.41v27.609H26.03a1.013 1.013 0 0 0-.996 1.02 34.358 34.358 0 0 0 1.49 3.57 2 2 0 0 0 1.828 1.188h7.296a2 2 0 0 0 1.828-1.188l1.149-2.589L58 49.487v2.74a2.823 2.823 0 0 1-2.82 2.82H8.82A2.823 2.823 0 0 1 6 52.227v-2.74h16.03a1 1 0 0 0 0-2H8.81v-27.61a3.228 3.228 0 0 1 3-3.41h6.89c-3.535 9.154 3.658 19.594 13.63 19.48 11.076.08 18.127-12.336 12.587-21.706a14.54 14.54 0 0 0-25.162-.073 1.646 1.646 0 0 1-.163.299H11.81a5.223 5.223 0 0 0-5 5.41v27.61H5a1 1 0 0 0-1 1v3.74a4.825 4.825 0 0 0 4.82 4.82h46.36a4.825 4.825 0 0 0 4.82-4.82v-3.74a1 1 0 0 0-1-1zm-23.352 3.778h-7.296l-.788-1.775h8.872zm-4.332-17.37a12.517 12.517 0 0 1-9.29-5.372l2.072-1.196a10.137 10.137 0 0 0 7.218 4.188zm2 .001v-2.38a10.12 10.12 0 0 0 7.224-4.178l2.073 1.197a12.5 12.5 0 0 1-9.297 5.361zm11.521-12.471A12.435 12.435 0 0 1 43.61 26.8l-2.064-1.192a10.127 10.127 0 0 0 .008-8.344l2.064-1.192a12.412 12.412 0 0 1 1.22 5.353zM33.33 8.967a12.503 12.503 0 0 1 9.295 5.37l-2.073 1.196a10.124 10.124 0 0 0-7.222-4.187zm7.129 12.458a8.144 8.144 0 0 1-8.13 8.14c-10.794-.446-10.804-15.824 0-16.27a8.138 8.138 0 0 1 8.13 8.13zM31.329 8.966v2.38a10.138 10.138 0 0 0-7.226 4.177l-2.073-1.196a12.518 12.518 0 0 1 9.3-5.36zm-10.295 7.095 2.064 1.192a10.022 10.022 0 0 0-.003 8.343l-2.064 1.192a12.473 12.473 0 0 1 .003-10.727z" fill="currentColor"/>
      <path d="M32.322 22.446a1.276 1.276 0 1 1-1.225 1.632 1 1 0 0 0-1.921.556 3.29 3.29 0 0 0 2.146 2.202v.352a1 1 0 0 0 2 0v-.363a3.272 3.272 0 0 0-1-6.38A1.276 1.276 0 1 1 33.57 18.9a1 1 0 0 0 1.956-.418 3.287 3.287 0 0 0-2.204-2.423c.082-.687-.226-1.374-1-1.385-.78.016-1.08.697-1 1.392a3.272 3.272 0 0 0 1 6.38z" fill="currentColor"/>
    </g>
  </svg>
);

const IconPayment = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M38.972 31.507a7.01 7.01 0 0 0-4.32-12.487H23.604a3.001 3.001 0 0 0-2.998 2.998v19.988a3.001 3.001 0 0 0 2.998 2.998h12.8c7.723-.104 9.639-10.635 2.568-13.497zm-16.367-9.49a1 1 0 0 1 1-.999h11.047a4.997 4.997 0 1 1 0 9.994H22.605zm13.798 20.988H23.604a1 1 0 0 1-.999-1v-8.994h13.798a4.997 4.997 0 0 1 0 9.994z" fill="currentColor"/>
      <path d="M51.798 12.238a27.71 27.71 0 0 0-3.132-2.708 1 1 0 0 0-1.186 1.609 25.317 25.317 0 0 1 2.162 1.82l-2.117 2.117A22.896 22.896 0 0 0 33.002 9.05V6.057a25.425 25.425 0 0 1 11.2 3.02 1 1 0 0 0 .946-1.761C26.702-2.634 3.907 11.036 4.02 32.012c-.31 15.036 12.945 28.294 27.983 27.983 24.827-.03 37.332-30.174 19.795-47.757zm-.734 2.126a25.768 25.768 0 0 1 6.899 16.648h-3A22.896 22.896 0 0 0 48.94 16.49zm-38.123 0 2.118 2.117A22.815 22.815 0 0 0 9.05 31.012H6.043a25.768 25.768 0 0 1 6.898-16.648zM6.043 33.01h2.999a22.896 22.896 0 0 0 6.025 14.524L12.94 49.66A25.768 25.768 0 0 1 6.043 33.01zm24.96 24.96a25.768 25.768 0 0 1-16.648-6.898l2.125-2.125a22.896 22.896 0 0 0 14.523 6.025zm-19.988-25.96a20.892 20.892 0 0 1 11.64-18.784 1 1 0 0 0-.892-1.788 23.283 23.283 0 0 0-5.294 3.626l-2.114-2.114a25.768 25.768 0 0 1 16.648-6.9v3.01a22.7 22.7 0 0 0-5.356.865 1 1 0 0 0 .558 1.918c13.1-3.976 26.996 6.454 26.785 20.168-1.15 27.836-40.823 27.84-41.975 0zm21.987 25.96v-2.998a22.896 22.896 0 0 0 14.523-6.025l2.125 2.125a25.768 25.768 0 0 1-16.648 6.899zm18.062-8.311-2.125-2.125a22.896 22.896 0 0 0 6.024-14.524h3a25.768 25.768 0 0 1-6.9 16.649z" fill="currentColor"/>
    </g>
  </svg>
);

const IconCredentialing = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M49.5 4H24.34a6.007 6.007 0 0 0-6 6v5.29a1 1 0 0 0 2 0V10a4.005 4.005 0 0 1 4-4h3.218l1.237 3.066a3.984 3.984 0 0 0 3.71 2.503h8.826a3.984 3.984 0 0 0 3.71-2.503L46.277 6H49.5a4.004 4.004 0 0 1 4 4v44a4.004 4.004 0 0 1-4 4H24.34a4.005 4.005 0 0 1-4-4V39.42h11.8a6.774 6.774 0 0 0 12.998 2.159 1 1 0 0 0-1.842-.78 4.778 4.778 0 1 1-2.638-6.3 1 1 0 0 0 1.298-.56c.446-1.634-1.965-1.701-3.062-1.776a6.785 6.785 0 0 0-6.6 5.257H13.502a3.003 3.003 0 0 1-3-3v-7.932h27.4v2.672a1 1 0 0 0 2 0v-5.87a5.006 5.006 0 0 0-5-5H13.5a5.006 5.006 0 0 0-5 5c.007 1.424-.005 9.521 0 11.13a5.006 5.006 0 0 0 5 5h4.84V54a6.007 6.007 0 0 0 6 6H49.5a6.007 6.007 0 0 0 6-6V10a6.007 6.007 0 0 0-6-6zm-6.314 4.317a1.994 1.994 0 0 1-1.855 1.252h-8.827a1.992 1.992 0 0 1-1.854-1.252l-.934-2.312H44.12zM10.501 23.29a3.003 3.003 0 0 1 3-3h21.4a3.003 3.003 0 0 1 3 3v1.198H10.5z" fill="currentColor"/>
      <path d="M33.472 52.52a1 1 0 0 0 0 2h6.89a1 1 0 0 0 0-2zM37.844 37.294a1 1 0 0 0-1.414 1.415l2.387 2.387a1 1 0 0 0 1.414 0l5.464-5.465a1 1 0 0 0-1.414-1.414l-4.757 4.757zM13.29 33.143a1 1 0 0 0 0 2h2.45a1 1 0 0 0 0-2z" fill="currentColor"/>
    </g>
  </svg>
);

const IconAudit = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M49.5 4H24.34a6.007 6.007 0 0 0-6 6v5.29a1 1 0 0 0 2 0V10a4.005 4.005 0 0 1 4-4h3.218l1.237 3.066a3.984 3.984 0 0 0 3.71 2.503h8.826a3.984 3.984 0 0 0 3.71-2.503L46.277 6H49.5a4.004 4.004 0 0 1 4 4v44a4.004 4.004 0 0 1-4 4H24.34a4.005 4.005 0 0 1-4-4V39.42h11.8a6.774 6.774 0 0 0 12.998 2.159 1 1 0 0 0-1.842-.78 4.778 4.778 0 1 1-2.638-6.3 1 1 0 0 0 1.298-.56c.446-1.634-1.965-1.701-3.062-1.776a6.785 6.785 0 0 0-6.6 5.257H13.502a3.003 3.003 0 0 1-3-3v-7.932h27.4v2.672a1 1 0 0 0 2 0v-5.87a5.006 5.006 0 0 0-5-5H13.5a5.006 5.006 0 0 0-5 5c.007 1.424-.005 9.521 0 11.13a5.006 5.006 0 0 0 5 5h4.84V54a6.007 6.007 0 0 0 6 6H49.5a6.007 6.007 0 0 0 6-6V10a6.007 6.007 0 0 0-6-6zm-6.314 4.317a1.994 1.994 0 0 1-1.855 1.252h-8.827a1.992 1.992 0 0 1-1.854-1.252l-.934-2.312H44.12zM10.501 23.29a3.003 3.003 0 0 1 3-3h21.4a3.003 3.003 0 0 1 3 3v1.198H10.5z" fill="currentColor"/>
      <path d="M33.472 52.52a1 1 0 0 0 0 2h6.89a1 1 0 0 0 0-2zM37.844 37.294a1 1 0 0 0-1.414 1.415l2.387 2.387a1 1 0 0 0 1.414 0l5.464-5.465a1 1 0 0 0-1.414-1.414l-4.757 4.757zM13.29 33.143a1 1 0 0 0 0 2h2.45a1 1 0 0 0 0-2z" fill="currentColor"/>
    </g>
  </svg>
);

const IconAnalytics = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" style={iconStyle} xmlSpace="preserve">
    <g>
      <path d="M49.5 4H24.34a6.007 6.007 0 0 0-6 6v5.29a1 1 0 0 0 2 0V10a4.005 4.005 0 0 1 4-4h3.218l1.237 3.066a3.984 3.984 0 0 0 3.71 2.503h8.826a3.984 3.984 0 0 0 3.71-2.503L46.277 6H49.5a4.004 4.004 0 0 1 4 4v44a4.004 4.004 0 0 1-4 4H24.34a4.005 4.005 0 0 1-4-4V39.42h11.8a6.774 6.774 0 0 0 12.998 2.159 1 1 0 0 0-1.842-.78 4.778 4.778 0 1 1-2.638-6.3 1 1 0 0 0 1.298-.56c.446-1.634-1.965-1.701-3.062-1.776a6.785 6.785 0 0 0-6.6 5.257H13.502a3.003 3.003 0 0 1-3-3v-7.932h27.4v2.672a1 1 0 0 0 2 0v-5.87a5.006 5.006 0 0 0-5-5H13.5a5.006 5.006 0 0 0-5 5c.007 1.424-.005 9.521 0 11.13a5.006 5.006 0 0 0 5 5h4.84V54a6.007 6.007 0 0 0 6 6H49.5a6.007 6.007 0 0 0 6-6V10a6.007 6.007 0 0 0-6-6zm-6.314 4.317a1.994 1.994 0 0 1-1.855 1.252h-8.827a1.992 1.992 0 0 1-1.854-1.252l-.934-2.312H44.12zM10.501 23.29a3.003 3.003 0 0 1 3-3h21.4a3.003 3.003 0 0 1 3 3v1.198H10.5z" fill="currentColor"/>
      <path d="M33.472 52.52a1 1 0 0 0 0 2h6.89a1 1 0 0 0 0-2zM37.844 37.294a1 1 0 0 0-1.414 1.415l2.387 2.387a1 1 0 0 0 1.414 0l5.464-5.465a1 1 0 0 0-1.414-1.414l-4.757 4.757zM13.29 33.143a1 1 0 0 0 0 2h2.45a1 1 0 0 0 0-2z" fill="currentColor"/>
    </g>
  </svg>
);

/* ------------------------------------------------------------------ */
/* Data                                                                */
/* ------------------------------------------------------------------ */

const SERVICES = [
  { title: "Medical Billing & Coding",            desc: "Expert ICD-10, CPT, and HCPCS coding services ensuring accuracy, compliance, and maximum reimbursement.",        icon: <IconBilling /> },
  { title: "Eligibility & Benefits Verification", desc: "Real-time insurance eligibility and benefits verification to prevent denials and ensure proper billing.",          icon: <IconEligibility /> },
  { title: "Charge Entry & Claim Submission",     desc: "Accurate charge entry and clean claim submission with advanced scrubbing for first-pass acceptance.",              icon: <IconClaim /> },
  { title: "AR Follow-Up & Denial Management",    desc: "Proactive accounts receivable follow-up, denial analysis, and appeals management to recover lost revenue.",       icon: <IconAR /> },
  { title: "Payment Posting & Reconciliation",    desc: "Timely and accurate ERA/EOB posting with full reconciliation to maintain clean and balanced accounts.",           icon: <IconPayment /> },
  { title: "Provider Credentialing & Enrollment", desc: "Complete credentialing, re-credentialing, and payer enrollment services to ensure proper reimbursement.",        icon: <IconCredentialing /> },
  { title: "Medical Billing Audits",              desc: "Comprehensive billing audits to identify revenue leakage, ensure compliance, and improve financial performance.", icon: <IconAudit /> },
  { title: "Reporting & Analytics",               desc: "Advanced reporting and analytics with custom dashboards, KPI tracking, and payer performance insights.",          icon: <IconAnalytics /> },
];

const STEPS = [
  { n: 1, title: "Assessment",      desc: "We analyze your current billing processes and identify areas for improvement.", arch: "assets/images/arch-line.svg",         cls: "" },
  { n: 2, title: "Implementation",  desc: "Seamless integration with your practice management system.",                    arch: "assets/images/arch-line-reverse.svg", cls: "reverse" },
  { n: 3, title: "Optimization",    desc: "Continuous process improvement to maximize your revenue.",                      arch: "assets/images/arch-line.svg",         cls: "" },
  { n: 4, title: "Reporting",       desc: "Regular reports and insights to keep you informed.",                            arch: null,                                  cls: "last" },
];

/* ------------------------------------------------------------------ */
/* Animated Counter                                                    */
/* ------------------------------------------------------------------ */

function Counter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const startTime = performance.now();
          const tick = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) requestAnimationFrame(tick);
            else setCount(end);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [end, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
}



export default function ServicesPage() {
  return (
    <>
  
      <section
        className="services-hero-dark"
        style={{ background: "linear-gradient(135deg, #0a1628 0%, #0d2341 50%, #0a1f3d 100%)", padding: "100px 0 80px" }}
      >
        <div className="container text-center">

        
          <span
            className="badge-hipaa"
            data-aos="fade-down"
            style={{
              display: "inline-flex", alignItems: "center", gap: 6,
              background: "rgba(255,255,255,0.12)", color: "#fff",
              border: "1px solid rgba(255,255,255,0.25)", borderRadius: 50,
              padding: "8px 20px", fontSize: 13, fontWeight: 500, marginBottom: 20,
            }}
          >
            <i className="bi bi-shield-check"></i> HIPAA Compliant &amp; Secure
          </span>

          
          <h1
            className="hero-title mt-3"
            data-aos="fade-up"
            data-aos-delay="100"
            style={{ color: "#fff" }}
          >
            Comprehensive Medical Billing &amp; <br />
            <em>RCM Services</em>
          </h1>

         
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            style={{
              color: "rgba(255,255,255,0.75)", maxWidth: 660,
              margin: "20px auto 36px", fontSize: 17, lineHeight: 1.75,
            }}
          >
            From patient registration to final payment, our end-to-end revenue cycle
            management services are designed to optimize cash flow and reduce
            administrative burden.
          </p>

        
          <div className="d-flex flex-wrap gap-3 justify-content-center" data-aos="fade-up" data-aos-delay="300">
            <Link
              to="/contact"
              style={{
                background: "#fff", color: "#0a1628", fontWeight: 700,
                borderRadius: 50, padding: "13px 32px", fontSize: 15,
                textDecoration: "none", display: "inline-block",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
                transition: "transform 0.2s",
              }}
            >
              Request a Free Consultation
            </Link>
            <Link
              to="/services"
              style={{
                background: "transparent", color: "#fff", fontWeight: 600,
                borderRadius: 50, padding: "13px 32px", fontSize: 15,
                textDecoration: "none", display: "inline-block",
                border: "2px solid rgba(255,255,255,0.5)",
                transition: "border-color 0.2s, background 0.2s",
              }}
            >
              Explore Services <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

        </div>
      </section>

      <section className="section services__v3" id="services">
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">Our Services</span>
            <h2 data-aos="fade-up" data-aos-delay="100">
              Comprehensive Medical Billing &amp; Revenue Cycle Management
            </h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              From eligibility checks to payment posting, we handle every step
              of your revenue cycle with precision.
            </p>
          </div>

          <div className="row g-4">
            {SERVICES.map((s, i) => (
              <div key={i} className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay={i * 80}>
           
                <div className="feature-card h-100">
                  <div className="feature-icon">
                    {s.icon}
                  </div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section howitworks__v1" id="how-it-works" style={{ background: "#f4f7fb" }}>
        <div className="container">
          <div className="section-header text-center mb-5">
            <span className="section-tag" data-aos="fade-up">How We Work With You</span>
            <h2 data-aos="fade-up" data-aos-delay="100">Our Proven Process</h2>
            <p className="section-subtitle" data-aos="fade-up" data-aos-delay="200">
              NovaCare RCM delivers a proven, end-to-end revenue cycle workflow that
              streamlines billing, improves collections, and ensures compliance.
            </p>
          </div>

          <div className="row g-md-5">
            {STEPS.map((step, i) => (
              <div key={i} className="col-md-6 col-lg-3" data-aos="fade-up" data-aos-delay={i * 300}>
                <div
                  className={`step-card ${step.cls} text-center h-100 d-flex flex-column justify-content-start position-relative`}
                  style={{
                    background: "#fff",
                    borderRadius: 16,
                    padding: "32px 20px 28px",
                    border: "1px solid #e8edf5",
                    boxShadow: "0 2px 20px rgba(0,0,0,0.06)",
                  }}
                >
                  {step.arch && (
                    <div data-aos="fade-right" data-aos-delay={i * 300 + 500}>
                      <img className={`arch-line ${step.cls}`} src={step.arch} alt="" />
                    </div>
                  )}
           
                  <span
                    className="step-number rounded-circle text-center fw-bold mb-5 mx-auto"
                    style={{
                      display: "flex", alignItems: "center", justifyContent: "center",
                      width: 56, height: 56, borderRadius: "50%",
                      background: "#0a1628", color: "#fff",
                      fontSize: 20, fontWeight: 700, flexShrink: 0,
                    }}
                  >
                    {step.n}
                  </span>
                  <div>
                    <h3 className="fs-5 mb-4" style={{ fontWeight: 600, color: "#1a2332" }}>{step.title}</h3>
                    <p style={{ color: "#6b7a8d", fontSize: 15, lineHeight: 1.65 }}>{step.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
      <section className="section commitment__v1">
        <div className="container">
          <div className="row mb-5">
            <div className="col-lg-6 mx-auto text-center">
              <span className="section-tag" data-aos="fade-up">Our Commitment</span>
              <h2 className="mt-3 mb-3" data-aos="fade-up" data-aos-delay="100">
                Built on Trust &amp; Excellence
              </h2>
              <p className="text-muted" data-aos="fade-up" data-aos-delay="200">
                Driven by a passion to revolutionize medical billing with modern
                technology and unwavering dedication to your success.
              </p>
            </div>
          </div>
          <div className="row g-4">
            {[
              { icon: 'bi-shield-check',   title: 'Integrity First',      desc: 'Complete transparency and honesty in every transaction and client interaction.' },
              { icon: 'bi-graph-up-arrow', title: 'Results-Driven',       desc: "Your success is our success. We're committed to maximizing revenue and minimizing denials." },
              { icon: 'bi-people',         title: 'Partnership Approach', desc: "We become an extension of your team, invested in your long-term growth." },
            ].map((c, i) => (
              <div key={i} className="col-md-4" data-aos="fade-up" data-aos-delay={i * 100}>
                <div className="commitment-card h-100 text-center">
                  <div className="icon mb-4">
                    <i className={`bi ${c.icon}`}></i>
                  </div>
                  <h5>{c.title}</h5>
                  <p>{c.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="stats-bar">
        <div className="container">
          <div className="row g-0">
            {[
              { value: '10K+', label: 'Customer Satisfaction' },
              { value: '200%+', label: 'Revenue Increase' },
              { value: '98%', label: 'Clean Claim Rate' },
              { value: '20x', label: 'Business Growth' },
            ].map((s, i) => (
              <div className="col-6 col-md-3" key={i}>
                <div className="stat-item">
                  <span className="stat-value">{s.value}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    
      <section className="section cta__v1">
        <div className="container">
          <div className="col-lg-10 mx-auto">
            <div className="cta-box" data-aos="fade-up">
              <div className="row align-items-center gy-4">
                <div className="col-lg-8">
                  <span className="cta-tag">Free Consultation</span>
                  <h2 className="mt-3 mb-3">Ready to Optimize Your Revenue Cycle?</h2>
                  <p>
                    Schedule a free billing audit today and discover how NovaCare
                    can increase your revenue while reducing administrative burden.
                  </p>
                </div>
                <div className="col-lg-4 text-lg-end">
                  <div className="d-flex flex-column gap-3">
                    <Link to="/contact" className="btn btn-cta-white">
                      Request Free Audit
                    </Link>
                    <a href="tel:+16462309642" className="btn btn-cta-outline">
                      <i className="bi bi-telephone me-2"></i> +1 (646)-230-9642
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}