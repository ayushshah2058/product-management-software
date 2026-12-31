import React from 'react'
import Props from './Props'

export function Child({ onNotify }) {
  return (
    <>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <h1>Hello</h1>
      <button className='border' type="submit" onClick={onNotify}>
        Trigger Alert
      </button>
    </>
  );
}

export default Child