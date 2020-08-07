import React from 'react'

// const menuItems = [
//   {
//     id: 'home',
//     name: 'Home',
//     icon: 'home',
//     href: '#/'
//   },
//   {
//     id: 'teams',
//     name: 'Teams',
//     icon: 'users',
//     href: '#/teams'
//   }
// ]

interface IProps {
  menu: string
}

const Layout: React.FunctionComponent<IProps> = props => (
  <div className="ui bottom attached">
    {/* <div className="ui visible blue inverted left vertical sidebar menu">
      {menuItems.map((item, index) => (
        <a
          className={`item ${props.menu === item.id ? 'active' : ''}`}
          href={item.href}
          key={index}
        >
          <i className={`${item.icon} icon`}></i>
          {item.name}
        </a>
      ))}
    </div> */}
    <div style={{ height: '100vh' }}>
      <div className="ui basic segment" style={{ padding: 24 }}>
        {props.children}
      </div>
    </div>
  </div>
)

export default Layout
