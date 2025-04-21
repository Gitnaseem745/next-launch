'use client';

import { DownloadTemplate, EditConfig, HostGithub, HostVercel } from './illustrations';

const Skeleton = ({ className = '' }: { className?: string }) => (
    <div className={`bg-gray-300 bg-opacity-40 rounded-md ${className}`} />
);


export const PurchaseDownloadMockup = () => (
    <div className='w-full mx-auto'>
        <DownloadTemplate />
    </div>
);

export const CustomizeEditMockup = () => (
    <div className='w-full mx-auto'>
        <EditConfig />
    </div>
);

export const CreateRepoPushMockup = () => (
    <div className='w-full mx-auto'>
        <HostGithub />
    </div>
);

export const HostVercelMockup = () => (
    <div className='max-w-md w-full mx-auto'>
        <HostVercel />
    </div>
);
