import Button from './Button'

export default function ErrorState({ message = 'Something went wrong while loading this content.', onRetry }) {
  return (
    <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center sm:p-10">
      <p className="mb-2 text-3xl" aria-hidden="true">⚠️</p>
      <h3 className="text-lg font-bold text-red-800">We couldn't load the data</h3>
      <p className="mx-auto mt-1 max-w-md text-red-700">{message}</p>
      {onRetry && <Button onClick={onRetry} className="mt-5">Retry</Button>}
    </div>
  )
}
