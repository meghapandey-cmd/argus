import React from 'react'

/**
 * Flexible Progress Bar Component
 * Supports: percentage progress, step counting, elapsed/estimated time, custom colors
 */
export default function ProgressBar({
  percentage = 0,
  label = '',
  showPercentage = true,
  showTime = false,
  elapsedTime = '',
  estimatedTime = '',
  variant = 'primary', // primary, success, warning, error
  animated = true,
  size = 'medium', // small, medium, large
  step = null, // Current step
  totalSteps = null, // Total steps
  stepLabel = '', // Custom step label like "Processing..."
  showLabel = true,
}) {
  // Determine height and text size based on size prop
  const heightClass = {
    small: 'h-2',
    medium: 'h-3',
    large: 'h-4',
  }[size]

  const textSize = {
    small: 'text-xs',
    medium: 'text-sm',
    large: 'text-base',
  }[size]

  // Determine color based on variant and percentage
  let barColor = 'bg-blue-500'
  let bgColor = 'bg-gray-200'

  if (variant === 'success') {
    barColor = 'bg-green-500'
  } else if (variant === 'warning') {
    barColor = 'bg-yellow-500'
  } else if (variant === 'error') {
    barColor = 'bg-red-500'
  } else if (variant === 'primary') {
    barColor = 'bg-blue-500'
  }

  // Auto-determine color based on percentage completion
  if (percentage >= 100) {
    barColor = 'bg-green-500'
  }

  const animationClass = animated && percentage > 0 && percentage < 100 ? 'animate-pulse' : ''

  return (
    <div className="w-full space-y-2">
      {/* Header with label and metadata */}
      {showLabel && (
        <div className="flex items-center justify-between gap-4">
          <div>
            {label && (
              <p className={`${textSize} font-medium text-title-text`}>
                {label}
              </p>
            )}
            {stepLabel && (
              <p className={`${textSize} text-grey mt-0.5`}>
                {stepLabel}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 text-right">
            {/* Step counter */}
            {step !== null && totalSteps !== null && (
              <div className={`${textSize} font-semibold text-title-text whitespace-nowrap`}>
                Step {step} of {totalSteps}
              </div>
            )}

            {/* Percentage display */}
            {showPercentage && (
              <div className={`${textSize} font-semibold text-title-text whitespace-nowrap`}>
                {Math.round(percentage)}%
              </div>
            )}

            {/* Time display */}
            {showTime && (
              <div className="text-right">
                {elapsedTime && (
                  <p className={`${textSize} text-grey`}>
                    Elapsed: {elapsedTime}
                  </p>
                )}
                {estimatedTime && (
                  <p className={`${textSize} text-grey`}>
                    Est: {estimatedTime}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Progress bar */}
      <div className={`w-full ${bgColor} rounded-full overflow-hidden`}>
        <div
          className={`${heightClass} ${barColor} rounded-full transition-all duration-300 ${animationClass}`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>

      {/* Additional info below bar */}
      {(elapsedTime || estimatedTime) && !showTime && (
        <div className="flex items-center justify-between gap-2 text-xs text-grey mt-1">
          {elapsedTime && <span>Elapsed: {elapsedTime}</span>}
          {estimatedTime && <span>Est: {estimatedTime}</span>}
        </div>
      )}
    </div>
  )
}

/**
 * Step Progress Component - Shows step progress with visual indicators
 */
export function StepProgress({
  currentStep = 1,
  totalSteps = 4,
  steps = [],
  showStepLabels = true,
  showPercentage = true,
  variant = 'primary',
}) {
  const percentage = (currentStep / totalSteps) * 100

  return (
    <div className="w-full space-y-4">
      {/* Main progress bar */}
      <ProgressBar
        percentage={percentage}
        showPercentage={showPercentage}
        step={currentStep}
        totalSteps={totalSteps}
        variant={variant}
        size="medium"
        showLabel={false}
      />

      {/* Step indicators */}
      {steps.length > 0 && (
        <div className="flex items-start justify-between gap-2">
          {steps.map((stepInfo, idx) => {
            const stepNum = idx + 1
            const isCompleted = stepNum < currentStep
            const isCurrent = stepNum === currentStep
            const isPending = stepNum > currentStep

            return (
              <div key={stepNum} className="flex-1">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all border-2 ${
                      isCompleted
                        ? 'bg-green-100 text-green-700 border-green-700'
                        : isCurrent
                        ? 'bg-blue-100 text-blue-700 border-blue-700'
                        : 'bg-gray-100 text-grey border-gray-300'
                    }`}
                  >
                    {isCompleted ? '✓' : stepNum}
                  </div>
                  {showStepLabels && (
                    <p className="text-xs font-medium text-title-text text-center mt-2 line-clamp-2">
                      {stepInfo.label || `Step ${stepNum}`}
                    </p>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

/**
 * Multi-stat Progress Component - Shows progress with multiple metrics
 */
export function MultiStatProgress({
  percentage = 0,
  label = '',
  stats = [], // Array of { label, value, icon? }
  elapsedTime = '',
  variant = 'primary',
}) {
  return (
    <div className="w-full space-y-3">
      <ProgressBar
        percentage={percentage}
        label={label}
        variant={variant}
        showPercentage={true}
      />

      {/* Stats display */}
      {stats.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mt-3">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-light-grey rounded-lg p-2 text-center border border-gray-200"
            >
              {stat.icon && (
                <div className="text-lg mb-1">{stat.icon}</div>
              )}
              <p className="text-xs text-grey mb-0.5">{stat.label}</p>
              <p className="text-sm font-bold text-title-text">{stat.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Elapsed time */}
      {elapsedTime && (
        <p className="text-xs text-grey text-center">
          Elapsed: {elapsedTime}
        </p>
      )}
    </div>
  )
}
