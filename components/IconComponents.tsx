
import React from 'react';

const iconSize = "w-5 h-5";

export const BedIcon: React.FC<{ className?: string }> = ({ className }) => (
  <i className={`fa-solid fa-bed ${iconSize} ${className}`}></i>
);

export const BathIcon: React.FC<{ className?: string }> = ({ className }) => (
  <i className={`fa-solid fa-bath ${iconSize} ${className}`}></i>
);

export const AreaIcon: React.FC<{ className?: string }> = ({ className }) => (
  <i className={`fa-solid fa-ruler-combined ${iconSize} ${className}`}></i>
);

export const GasIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-fire-flame-simple ${iconSize} ${className}`}></i>
);

export const LiftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-elevator ${iconSize} ${className}`}></i>
);

export const GeneratorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-car-battery ${iconSize} ${className}`}></i>
);

export const ParkingIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-square-parking ${iconSize} ${className}`}></i>
);

export const WifiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-wifi ${iconSize} ${className}`}></i>
);

export const AcIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-snowflake ${iconSize} ${className}`}></i>
);

export const SecurityIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-shield-halved ${iconSize} ${className}`}></i>
);

export const BalconyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-mountain-sun ${iconSize} ${className}`}></i>
);

export const MapPinIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-map-pin ${iconSize} ${className}`}></i>
);

export const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-share-nodes ${iconSize} ${className}`}></i>
);

export const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-times text-2xl ${className}`}></i>
);

export const FilterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-sliders ${iconSize} ${className}`}></i>
);

export const VerifiedIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-circle-check text-blue-500 ${className}`}></i>
);

export const ViewsIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-eye ${iconSize} ${className}`}></i>
);

export const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-calendar-days ${iconSize} ${className}`}></i>
);

export const FloorIcon: React.FC<{ className?: string }> = ({ className }) => (
    <i className={`fa-solid fa-building ${iconSize} ${className}`}></i>
);
