import { useAppDispatch, useAppSelector } from '@/store/hooks.ts';
import { decrement, increment, selectCount } from '@/store/slice/counterSlice.ts';

export const Counter = () => {
  const dispatch = useAppDispatch();
  const count = useAppSelector(selectCount);

  return (
    <div className='flex items-center justify-center'>
      <div className='container py-6 text-center'>
        <div className='content-center items-center'>
          <button className='btn btn-lg btn-warning' onClick={() => dispatch(decrement())}>
            -
          </button>
          <span className='px-6 font-mono text-lg font-bold' aria-label='count'>
            {count}
          </span>
          <button className='btn btn-lg btn-success' onClick={() => dispatch(increment())}>
            +
          </button>
        </div>
      </div>
    </div>
  );
};
