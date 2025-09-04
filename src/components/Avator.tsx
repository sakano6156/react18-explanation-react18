import React, { ReactNode } from 'react'

type Props = {
    children: ReactNode;
    isSelected?: boolean;
    onClick: (assignee: string) => void;
}

const Avator = ({children, isSelected = false, onClick}: Props) => {
    const border = isSelected ? '3px solid orange' : '1px solid gray'
    
  return (
    <div style={{
        width: '30px',
        height: '30px',
        border,
        borderRadius: '50%',
        textAlign:'center',
        lineHeight: '30px',
        userSelect: 'none',
        cursor: 'pointer',
        margin: '10px'
    }} onClick={() => onClick(`${children}`)}>
        {children}
    </div>
  )
}

export default Avator