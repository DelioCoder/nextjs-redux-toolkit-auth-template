"use client"
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { increment, decrement } from '@/redux/features/counterSlice';
import { useGetUsersQuery, useGetUserByIdQuery } from '@/redux/services/userApi';

function HomePage() {
  const count = useAppSelector(state => state.counterReducer.counter);

  const { data, error, isLoading, isFetching } = useGetUsersQuery(null);
  const dispatch = useAppDispatch();

  if (isLoading || isFetching) return <p>Loading...</p>
  if (error) return <p>some error</p>;

  return (
    <div>
      <h1 className='text-center text-2xl'>
        Total: {count}
      </h1>

      <button
        className='bg-green-500 px-3 py-2 rounded-md'
        type='button'
        onClick={() => { dispatch(increment()) }}
      >
        Increment
      </button>
      <br />
      <button
        className='bg-rose-500 px-3 py-2 rounded-md'
        type='button'
        onClick={() => { dispatch(decrement()) }}
      >
        Decrement
      </button>

      <div className='grid grid-cols-3 gap-4'>
        {
          data?.map((user, i) => (
            <div className='bg-zinc-800 rounded-lg p-4' key={i}>
              <p>{user.name}</p>
              <p>{user.username}</p>
              <p>{user.email}</p>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default HomePage