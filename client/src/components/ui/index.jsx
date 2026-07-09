/*
  Vibely UI Components - Core Primitives
  Reusable, accessible, mobile-optimized components
  ===============================================
*/

import React, { forwardRef, useState } from 'react'
import { EyeIcon, EyeOffIcon, CheckIcon, AlertCircleIcon, InfoIcon, CloseIcon } from './Icons'

// ========================================
// BUTTON COMPONENT
// ========================================

export const Button = forwardRef(({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  loading = false,
  disabled = false,
  fullWidth = false,
  className = '',
  ...props
}, ref) => {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    danger: 'btn-danger',
    gradient: 'btn-gradient',
  }

  const sizes = {
    sm: 'btn-sm',
    md: 'btn-md',
    lg: 'btn-lg',
    xl: 'btn-xl',
  }

  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`
        btn ${variants[variant]} ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : icon ? (
        <span className="w-5 h-5">{icon}</span>
      ) : null}
      {children}
      {iconRight && <span className="w-5 h-5">{iconRight}</span>}
    </button>
  )
})

Button.displayName = 'Button'

// ========================================
// ICON BUTTON COMPONENT
// ========================================

export const IconButton = forwardRef(({
  children,
  variant = 'ghost',
  size = 'md',
  badge,
  className = '',
  ...props
}, ref) => {
  const variants = {
    primary: 'bg-primary-600 text-white hover:bg-primary-700',
    secondary: 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700',
    ghost: 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800',
    danger: 'text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20',
  }

  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  return (
    <button
      ref={ref}
      className={`
        relative inline-flex items-center justify-center 
        rounded-full transition-all duration-200
        focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500
        active:scale-95 touch-manipulation
        ${variants[variant]} ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {children}
      {badge !== undefined && (
        <span className="absolute -top-0.5 -right-0.5 badge-count">
          {badge > 99 ? '99+' : badge}
        </span>
      )}
    </button>
  )
})

IconButton.displayName = 'IconButton'

// ========================================
// INPUT COMPONENT
// ========================================

export const Input = forwardRef(({
  label,
  error,
  hint,
  icon,
  iconRight,
  size = 'md',
  className = '',
  containerClassName = '',
  ...props
}, ref) => {
  const sizes = {
    sm: 'input-sm',
    md: '',
    lg: 'input-lg',
  }

  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="input-icon-left">{icon}</span>
        )}
        <input
          ref={ref}
          className={`
            input ${sizes[size]}
            ${icon ? 'input-with-icon-left' : ''}
            ${iconRight ? 'input-with-icon-right' : ''}
            ${error ? 'input-error' : ''}
            ${className}
          `}
          {...props}
        />
        {iconRight && (
          <span className="input-icon-right">{iconRight}</span>
        )}
      </div>
      {error && (
        <p className="mt-1.5 text-sm text-red-600 flex items-center gap-1">
          <AlertCircleIcon className="w-4 h-4" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p className="mt-1.5 text-sm text-gray-500">{hint}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

// ========================================
// PASSWORD INPUT COMPONENT
// ========================================

export const PasswordInput = forwardRef(({
  label,
  error,
  hint,
  className = '',
  ...props
}, ref) => {
  const [visible, setVisible] = useState(false)

  return (
    <Input
      ref={ref}
      type={visible ? 'text' : 'password'}
      label={label}
      error={error}
      hint={hint}
      iconRight={
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
        >
          {visible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
        </button>
      }
      className={className}
      {...props}
    />
  )
})

PasswordInput.displayName = 'PasswordInput'

// ========================================
// TEXTAREA COMPONENT
// ========================================

export const Textarea = forwardRef(({
  label,
  error,
  hint,
  maxLength,
  className = '',
  containerClassName = '',
  ...props
}, ref) => {
  const [charCount, setCharCount] = useState(props.value?.length || 0)

  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={`textarea ${error ? 'input-error' : ''} ${className}`}
        onChange={(e) => {
          setCharCount(e.target.value.length)
          props.onChange?.(e)
        }}
        maxLength={maxLength}
        {...props}
      />
      <div className="flex items-center justify-between mt-1.5">
        {error ? (
          <p className="text-sm text-red-600 flex items-center gap-1">
            <AlertCircleIcon className="w-4 h-4" />
            {error}
          </p>
        ) : hint ? (
          <p className="text-sm text-gray-500">{hint}</p>
        ) : <span />}
        {maxLength && (
          <span className={`text-xs ${charCount >= maxLength ? 'text-red-500' : 'text-gray-400'}`}>
            {charCount}/{maxLength}
          </span>
        )}
      </div>
    </div>
  )
})

Textarea.displayName = 'Textarea'

// ========================================
// AVATAR COMPONENT
// ========================================

export const Avatar = ({
  src,
  alt = '',
  size = 'md',
  status,
  story = false,
  storyViewed = false,
  fallback,
  className = '',
  onClick,
}) => {
  const sizes = {
    xs: 'avatar-xs',
    sm: 'avatar-sm',
    md: 'avatar-md',
    lg: 'avatar-lg',
    xl: 'avatar-xl',
    '2xl': 'avatar-2xl',
    '3xl': 'avatar-3xl',
  }

  const [imgError, setImgError] = useState(false)

  const AvatarContent = (
    <div 
      className={`avatar ${sizes[size]} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {src && !imgError ? (
        <img 
          src={src} 
          alt={alt} 
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      ) : fallback ? (
        <span className="text-gray-500 font-medium">{fallback}</span>
      ) : (
        <span className="text-gray-400">
          <svg className="w-1/2 h-1/2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
          </svg>
        </span>
      )}
      {status && (
        <span className={`avatar-status ${status === 'online' ? 'avatar-status-online' : 'avatar-status-offline'}`} />
      )}
    </div>
  )

  if (story) {
    return (
      <div className={`avatar-story ${storyViewed ? 'avatar-story-viewed' : ''}`}>
        <div className="avatar-story-inner">
          {AvatarContent}
        </div>
      </div>
    )
  }

  return AvatarContent
}

// ========================================
// BADGE COMPONENT
// ========================================

export const Badge = ({
  children,
  variant = 'primary',
  dot = false,
  className = '',
}) => {
  const variants = {
    primary: 'badge-primary',
    secondary: 'badge-secondary',
    success: 'badge-success',
    warning: 'badge-warning',
    error: 'badge-error',
  }

  if (dot) {
    return <span className="badge-dot" />
  }

  return (
    <span className={`badge ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}

// ========================================
// CARD COMPONENT
// ========================================

export const Card = ({
  children,
  elevated = false,
  interactive = false,
  glass = false,
  padding = true,
  className = '',
  onClick,
  ...props
}) => {
  return (
    <div
      className={`
        card
        ${elevated ? 'card-elevated' : ''}
        ${interactive ? 'card-interactive' : ''}
        ${glass ? 'card-glass' : ''}
        ${padding ? 'p-4' : ''}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </div>
  )
}

// ========================================
// DIVIDER COMPONENT
// ========================================

export const Divider = ({ vertical = false, className = '' }) => (
  <div className={`${vertical ? 'divider-vertical' : 'divider'} ${className}`} />
)

// ========================================
// TOAST COMPONENT - Enhanced
// ========================================

export const Toast = ({ 
  message, 
  type = 'default', 
  action,
  onClose, 
  duration = 4000 
}) => {
  const [visible, setVisible] = React.useState(true)

  React.useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onClose?.(), 300)
    }, duration)
    return () => clearTimeout(timer)
  }, [message, duration, onClose])

  if (!message) return null

  const types = {
    default: 'toast',
    success: 'toast toast-success',
    error: 'toast toast-error',
    warning: 'toast toast-warning',
  }

  const icons = {
    success: <CheckIcon className="w-5 h-5" />,
    error: <AlertCircleIcon className="w-5 h-5" />,
    warning: <InfoIcon className="w-5 h-5" />,
  }

  return (
    <div 
      className={`
        ${types[type]}
        ${visible ? 'animate-slide-up' : 'opacity-0 translate-y-4'}
        transition-all duration-300
      `}
    >
      {icons[type] && <span>{icons[type]}</span>}
      <span className="flex-1 text-sm font-medium">{message}</span>
      {action && (
        <button 
          onClick={action.onClick}
          className="text-sm font-semibold hover:underline"
        >
          {action.label}
        </button>
      )}
      <button onClick={() => { setVisible(false); onClose?.() }} className="p-1">
        <CloseIcon className="w-4 h-4" />
      </button>
    </div>
  )
}

// ========================================
// SKELETON COMPONENT
// ========================================

export const Skeleton = ({ 
  width, 
  height, 
  circle = false, 
  className = '' 
}) => (
  <div
    className={`skeleton ${circle ? 'rounded-full' : ''} ${className}`}
    style={{ width, height }}
  />
)

export const SkeletonText = ({ lines = 1, lastLineWidth = '75%' }) => (
  <div className="space-y-2">
    {Array.from({ length: lines }).map((_, i) => (
      <Skeleton
        key={i}
        height="1rem"
        width={i === lines - 1 ? lastLineWidth : '100%'}
      />
    ))}
  </div>
)

// ========================================
// EMPTY STATE COMPONENT
// ========================================

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  className = '',
}) => (
  <div className={`flex flex-col items-center justify-center text-center py-12 px-4 ${className}`}>
    {icon && (
      <div className="w-16 h-16 mb-4 text-gray-300 dark:text-gray-600">
        {icon}
      </div>
    )}
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
      {title}
    </h3>
    {description && (
      <p className="text-gray-500 dark:text-gray-400 mb-6 max-w-sm">
        {description}
      </p>
    )}
    {action && typeof action === 'object' && action.label ? (
      <Button onClick={action.onClick} variant="primary" size="md">
        {action.label}
      </Button>
    ) : (
      action
    )}
  </div>
)

// ========================================
// LOADING SPINNER COMPONENT
// ========================================

export const Spinner = ({ size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6',
    lg: 'w-8 h-8',
    xl: 'w-12 h-12',
  }

  return (
    <svg
      className={`animate-spin text-primary-600 ${sizes[size]} ${className}`}
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  )
}

// ========================================
// FULL PAGE LOADER
// ========================================

export const PageLoader = () => (
  <div className="fixed inset-0 bg-white dark:bg-gray-950 flex items-center justify-center z-100">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center animate-pulse">
        <span className="text-white text-xl font-bold">V</span>
      </div>
      <Spinner size="md" />
    </div>
  </div>
)

// ========================================
// MODAL COMPONENT
// ========================================

export const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = 'md',
}) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    full: 'max-w-full mx-4',
  }

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className={`modal ${sizes[size]}`}>
        {title && (
          <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h2>
            <IconButton variant="ghost" size="sm" onClick={onClose}>
              <CloseIcon className="w-5 h-5" />
            </IconButton>
          </div>
        )}
        <div className="p-4 overflow-y-auto max-h-[60vh]">
          {children}
        </div>
        {footer && (
          <div className="flex items-center justify-end gap-3 p-4 border-t border-gray-200 dark:border-gray-700">
            {footer}
          </div>
        )}
      </div>
    </>
  )
}

// ========================================
// BOTTOM SHEET COMPONENT
// ========================================

export const BottomSheet = ({
  isOpen,
  onClose,
  title,
  children,
}) => {
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <>
      <div className="modal-backdrop" onClick={onClose} />
      <div className="bottom-sheet">
        <div className="bottom-sheet-handle" />
        {title && (
          <div className="px-4 pb-2">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white text-center">
              {title}
            </h2>
          </div>
        )}
        <div className="px-4 pb-4 max-h-[70vh] overflow-y-auto">
          {children}
        </div>
      </div>
    </>
  )
}

// ========================================
// SWITCH/TOGGLE COMPONENT
// ========================================

export const Switch = ({ checked, onChange, disabled = false, label, className = '' }) => (
  <label className={`inline-flex items-center gap-3 cursor-pointer ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}>
    <div className="relative">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        className="sr-only peer"
      />
      <div className="w-11 h-6 bg-gray-200 dark:bg-gray-700 rounded-full peer peer-checked:bg-primary-600 transition-colors" />
      <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform peer-checked:translate-x-5" />
    </div>
    {label && <span className="text-sm text-gray-700 dark:text-gray-300">{label}</span>}
  </label>
)

// ========================================
// TABS COMPONENT
// ========================================

export const Tabs = ({ tabs, activeTab, onChange, className = '' }) => (
  <div className={`flex border-b border-gray-200 dark:border-gray-700 ${className}`}>
    {tabs.map((tab) => (
      <button
        key={tab.id}
        onClick={() => onChange(tab.id)}
        className={`
          flex-1 py-3 text-sm font-medium text-center
          border-b-2 transition-colors
          ${activeTab === tab.id
            ? 'border-gray-900 dark:border-white text-gray-900 dark:text-white'
            : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
          }
        `}
      >
        {tab.icon && <span className="mr-2">{tab.icon}</span>}
        {tab.label}
      </button>
    ))}
  </div>
)

// Export all components
export default {
  Button,
  IconButton,
  Input,
  PasswordInput,
  Textarea,
  Avatar,
  Badge,
  Card,
  Divider,
  Toast,
  Skeleton,
  SkeletonText,
  EmptyState,
  Spinner,
  PageLoader,
  Modal,
  BottomSheet,
  Switch,
  Tabs,
}
