import { Button } from '@/components/ui/button.tsx'
import { Spinner } from './components/ui/spinner'

function App() {
  return (
    <div className='bg-[#242424]'>
      <div className='flex justify-center items-center flex-col gap-10 w-full h-[100vh]'>
        <h2 className='text-white text-3xl font-bold'>React + Typescript + Shadcn + Vite</h2>
        <Button variant={'outline'}>
          Generating
          <Spinner />
        </Button>
      </div>
    </div>
  )
}

export default App
