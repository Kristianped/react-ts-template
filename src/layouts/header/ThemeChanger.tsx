import { BsCheckCircleFill, BsMoonStarsFill } from '@react-icons/bootstrap-icons';
import { FaChevronDown } from '@react-icons/fontawesome5';

import {
  Popover,
  PopoverButton,
  PopoverContent,
  PopoverItem,
  PopoverMenu,
  PopoverTitle,
  ThemeItem,
} from '@/components';
import { DEFAULT_THEMES } from '@/constants.ts';

export const ThemeChanger = () => {
  return (
    <Popover popoverId='theme-changer' anchorName='themeChanger'>
      <PopoverButton title='Change theme' className='gap-1 btn-ghost px-1 btn-sm'>
        <BsMoonStarsFill className='size-4' />
        <FaChevronDown className='size-2 opacity-60' />
      </PopoverButton>
      <PopoverContent
        blur={'md'}
        horizontalPosition='span-inline-start'
        style={{ marginBlockStart: '0.5rem', inlineSize: '15rem' }}
      >
        <PopoverTitle>Set theme</PopoverTitle>
        <PopoverMenu className='block-120'>
          {DEFAULT_THEMES.map((item) => (
            <PopoverItem
              key={item}
              as='button'
              data-set-theme={item}
              data-act-class='[&_svg]:visible'
            >
              <ThemeItem dataTheme={item} />
              <div className='truncate text-start inline-32'>{item}</div>
              <BsCheckCircleFill className='invisible' />
            </PopoverItem>
          ))}
        </PopoverMenu>
      </PopoverContent>
    </Popover>
  );
};
