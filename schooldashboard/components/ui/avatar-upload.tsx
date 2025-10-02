'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Camera, Loader2, X, User as UserIcon } from 'lucide-react';
import { Button } from './button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface AvatarUploadProps {
  currentImageUrl?: string | null;
  userId: string;
  onUploadSuccess?: (url: string) => void;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  editable?: boolean;
  className?: string;
}

const sizeClasses = {
  sm: 'w-10 h-10',
  md: 'w-16 h-16',
  lg: 'w-24 h-24',
  xl: 'w-32 h-32'
};

const iconSizes = {
  sm: 16,
  md: 24,
  lg: 32,
  xl: 40
};

export function AvatarUpload({
  currentImageUrl,
  userId,
  onUploadSuccess,
  size = 'md',
  editable = true,
  className
}: AvatarUploadProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(currentImageUrl || null);
  const [uploading, setUploading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('Please select a valid image file (JPEG, PNG, GIF, or WebP)');
      return;
    }

    // Validate file size (5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      toast.error('Image size must be less than 5MB');
      return;
    }

    setUploading(true);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userId', userId);

      const response = await fetch('/api/users/profile-picture', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Upload failed');
      }

      const data = await response.json();
      setImageUrl(data.url);
      toast.success('Profile picture updated successfully!');

      if (onUploadSuccess) {
        onUploadSuccess(data.url);
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast.error(error.message || 'Failed to upload image');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemove = async () => {
    if (!imageUrl) return;

    setUploading(true);
    try {
      const response = await fetch(`/api/users/profile-picture?userId=${userId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to remove profile picture');
      }

      setImageUrl(null);
      toast.success('Profile picture removed');

      if (onUploadSuccess) {
        onUploadSuccess('');
      }
    } catch (error: any) {
      console.error('Remove error:', error);
      toast.error(error.message || 'Failed to remove image');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={cn('relative inline-block', className)}>
      <div
        className={cn(
          'relative rounded-full overflow-hidden bg-gray-100 border-2 border-gray-200',
          sizeClasses[size],
          editable && 'cursor-pointer hover:border-blue-500 transition-colors'
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => editable && fileInputRef.current?.click()}
      >
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt="Profile"
            fill
            className="object-cover"
            sizes={`${iconSizes[size]}px`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200">
            <UserIcon className="text-blue-600" size={iconSizes[size]} />
          </div>
        )}

        {editable && isHovered && !uploading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Camera className="text-white" size={iconSizes[size] / 2} />
          </div>
        )}

        {uploading && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <Loader2 className="text-white animate-spin" size={iconSizes[size] / 2} />
          </div>
        )}
      </div>

      {editable && imageUrl && !uploading && (
        <Button
          variant="destructive"
          size="icon"
          className="absolute -top-1 -right-1 h-6 w-6 rounded-full shadow-md"
          onClick={(e) => {
            e.stopPropagation();
            handleRemove();
          }}
        >
          <X className="h-3 w-3" />
        </Button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileSelect}
        disabled={!editable || uploading}
      />
    </div>
  );
}

interface AvatarDisplayProps {
  imageUrl?: string | null;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export function AvatarDisplay({
  imageUrl,
  name = 'User',
  size = 'md',
  className
}: AvatarDisplayProps) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div
      className={cn(
        'relative rounded-full overflow-hidden bg-gradient-to-br from-blue-100 to-blue-200 border-2 border-gray-200 flex items-center justify-center',
        sizeClasses[size],
        className
      )}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={name}
          fill
          className="object-cover"
          sizes={`${iconSizes[size]}px`}
        />
      ) : (
        <span className="text-blue-700 font-semibold" style={{ fontSize: iconSizes[size] / 2.5 }}>
          {initials}
        </span>
      )}
    </div>
  );
}
