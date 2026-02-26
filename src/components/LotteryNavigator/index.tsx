import {
  NavigationList,
  NavigationMenuContent,
  NavigationMenuDropDown,
  NavigationMenuLink,
  NavigationMenuRoot,
  NavigationMenuSelect,
  NavigationMenuTrigger,
  NavigationMenuViewport,
  ViewportPosition,
} from './styles'

import { CaretDownIcon, CaretLeftIcon } from '@phosphor-icons/react'
import { NavLink } from 'react-router-dom'
import { LotteryName } from '../../types'

export function LotteryNavigator() {
  const currentLocation = window.location.pathname
    .replace('/', '')
    .replace(/-/g, ' ')

  return (
    <NavigationMenuRoot delayDuration={9999} skipDelayDuration={-1}>
      <NavigationMenuSelect>
        <NavigationMenuDropDown>
          <NavigationMenuTrigger>
            {currentLocation}
            <CaretDownIcon aria-hidden weight="fill" size={16} />
          </NavigationMenuTrigger>

          <NavigationMenuContent>
            <NavigationList>
              {Object.values(LotteryName).map((lottery) => (
                <li key={lottery}>
                  <NavigationMenuLink asChild>
                    <NavLink to={`/${lottery}`}>
                      {lottery.replace(/-/g, ' ')}
                      <CaretLeftIcon weight="fill" size={16} />
                    </NavLink>
                  </NavigationMenuLink>
                </li>
              ))}
            </NavigationList>
          </NavigationMenuContent>
        </NavigationMenuDropDown>
      </NavigationMenuSelect>

      <ViewportPosition>
        <NavigationMenuViewport />
      </ViewportPosition>
    </NavigationMenuRoot>
  )
}
