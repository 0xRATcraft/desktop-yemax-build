(() => {
  if (globalThis.__YEMENYU_CONTENT_LOADED__) {
    return;
  }
  globalThis.__YEMENYU_CONTENT_LOADED__ = true;

  const USER_AGENT_PRESETS = Object.freeze({
    firefox: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:162.0) Gecko/20100101 Firefox/162.0',
    chrome: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36',
    edge: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/159.0.0.0 Safari/537.36 Edg/159.0.0.0'
  });
  const USER_AGENT_PRESET_KEYS = Object.freeze(['firefox', 'chrome', 'edge']);
  const USER_AGENT_DEFAULT_PRESET = 'firefox';
  const USER_AGENT_MAX_LENGTH = 400;

  const ACCENT_DEFAULT = '#007aff';
  const ACCENT_SWATCHES = Object.freeze([
    Object.freeze({ value: '#007aff', label: 'Синий' }),
    Object.freeze({ value: '#42a5f5', label: 'Голубой' }),
    Object.freeze({ value: '#26c6da', label: 'Бирюзовый' }),
    Object.freeze({ value: '#2ecc71', label: 'Зелёный' }),
    Object.freeze({ value: '#8bc34a', label: 'Лаймовый' }),
    Object.freeze({ value: '#f5c542', label: 'Жёлтый' }),
    Object.freeze({ value: '#f5a03a', label: 'Оранжевый' }),
    Object.freeze({ value: '#f05252', label: 'Красный' }),
    Object.freeze({ value: '#ff5c8a', label: 'Розовый' }),
    Object.freeze({ value: '#d946ef', label: 'Пурпурный' }),
    Object.freeze({ value: '#8b5cf6', label: 'Фиолетовый' }),
    Object.freeze({ value: '#6366f1', label: 'Индиго' })
  ]);

  const FONT_MODES = Object.freeze(['default', 'system', 'custom']);
  const FONT_CUSTOM_MAX_LENGTH = 120;
  const FONT_FILE_FAMILY = 'YeMaxCustomFont';
  const FONT_FILE_DB_NAME = 'yemax-fonts';
  const FONT_FILE_STORE = 'fonts';
  const FONT_FILE_KEY = 'custom';
  const FONT_FILE_MAX_BYTES = 25 * 1024 * 1024;
  const FONT_FILE_EXTENSIONS = Object.freeze(['ttf', 'otf', 'woff2']);
  const DEFAULT_FONT_STACK = '-apple-system, BlinkMacSystemFont, Roboto, system-ui, Avenir, Helvetica, Arial, sans-serif';
  const SYSTEM_FONT_STACK = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif';

  const TELEGRAM_CHANNEL_URL = 'https://t.me/YeMaxMod';
  const TELEGRAM_SUPPORT_URL = 'https://t.me/YeMaxSupportBot';
  const GITHUB_RELEASES_URL = 'https://github.com/Team-YeMax/YeMaxAddon/releases';
  const PAY_URL = 'https://pay.cloudtips.ru/p/26052c7e';
  const UPDATE_STORAGE_KEY = 'yemaxUpdate';
  const BADGES_TTL_MS = 5 * 60 * 1000;

  const DEFAULTS = Object.freeze({
    antiAnalytics: true,
    noAds: true,
    hideSferumFolder: false,
    userAgentPreset: USER_AGENT_DEFAULT_PRESET,
    userAgentCustom: '',
    customAccent: false,
    accentColor: ACCENT_DEFAULT,
    fontMode: 'default',
    fontCustom: '',
    fontFile: '',
    snowEffect: false,
    antiDelete: false,
    deletedOpacity: 0.55,
    deletedIconColor: '#ff6b6b'
  });
  const DELETED_MESSAGE_DB_NAME = 'yemax-deleted-messages';
  const DELETED_MESSAGE_STORE = 'messages';
  const DELETED_MESSAGE_MAX_RECORDS = 300;
  const DELETED_MESSAGE_MAX_HTML_LENGTH = 200000;
  const DELETED_MARK_EXTRA_META_WIDTH = 14;
  const DELETED_TRASH_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 12.2a1 1 0 0 0 1 .8h7a1 1 0 0 0 1-.8L17.5 7M10 11v5.5M14 11v5.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const RU_MONTH_INDEX = Object.freeze({ янв: 0, фев: 1, мар: 2, апр: 3, май: 4, мая: 4, июн: 5, июл: 6, авг: 7, сен: 8, окт: 9, ноя: 10, дек: 11 });
  const BTN_ID = 'yemenyu-dock-button';
  const PANEL_ID = 'yemenyu-panel-host';
  const TOAST_ID = 'yemax-toast-host';
  const NO_ADS_CLASS = 'yemenyu-no-ads';
  const HIDDEN_ATTR = 'data-yemenyu-hidden';
  const HIDE_SFERUM_FOLDER_CLASS = 'yemenyu-hide-sferum-folder';
  const HIDDEN_FOLDER_ATTR = 'data-yemenyu-hidden-folder';
  const AVATAR_DATA_URL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAPd0lEQVR4AcxZDZRV1XX+9rnvvYFBHCjlx/JTRUSoKCBEAygdgpTE1SgM6rhcWaiNywZx0S7bpk2DKIxKfvyLjbGx/qCpQPA3yFpWNIqBQBt/SKISQAXxjz9FSxhm3nv3nt1vn/vu8BjekKQxa+Vy993n7LPP3t/eZ59z7xscalxjFz05YdzCVReOa1mlfxRELIapBlQcEQABP+9E1qvoCoRhU5EwV9VBVeA1CRwct76qsm9jphtR17gRm7zTcWXr0G0ym5+ShIEu7ROLIFo/ruWp59HpOuSFA+MXPbmeSBpJCCbVUxrD+urTtkhM2C4dRwIRQfhHuY2plipzqM/AbK5QYmTtjNI+dfDb2wfKjacvemI9zXXcLmuNbXlyfewwIaHkMCLAxCk8E+udEHKEdNyzDSQEnji2TY+heeG4cecQ9Dvb69y3eb+T/dyEsS2rOoKgOWBMy+PPK+IJ0JjZTHCIlzv6YNnAxglYkAS5SAIEufGYuSh3kGqR7TjogfMyEs61dsrLVeOpDfkt7CvKEwwzHcCNXfTYBDYaSeFOazM0w6NW32QZBaWqh0gojiCppWOyMFh51OqbLKOKWgcT6bDfaNidajIIsFpMScQ2m2epMiNV8mqdWu2IWa7z7Tjlzxow5S/6Y/rQY3HesHqcf1I3zDi5AZ8b0QeTRw5GL1dG3lvmw+ITWOq3ls3OsgxbJjfsDs6t4LECIg4UNis3n2XA5OoZEPs2LnRn3NO3o0zIi+WDcG078b3Lzsaaa5ux5NJJuLXpDNzY/Je4vnka6RzMbzoLN8+aiFtnjsZTX2vC6msvwGkNBxF7zpUyPMuGYFhOdEC7Zt98eUum+afY+sqDhKlFhgEiK5zVo3cJjWTkQ1tYqybXqrGEJ0bMDZtLYig8xvZW3N00Bv/dciXGD+qHbvQSuTzdRYiiiPYpQI7tHNsOkcuhGyI0UHzPVbPw3N+fi7+bPhZ1sYcSbEybnsGIj4kxBri/vO0zYkno29rKlebRAdOxvkt4AoCTqY1AQmM01CG3sUAc5pjQaENB8d2LP4vvz2nChNGnIE/QTogKRtQ74ja5EQfIhHqRi/CnPRswe/ww3H3ZJEw6cSDyEVebKpZ5IzW/xMfUmpSkIVBPmY0bXgcukZK8LQ/J2jA7lFk7JSBKPFUdJp/YD0/OOx9nDhvE3ArzKfj/XQIR4VSH04YMwh3NYzB5QB3a2ouAF3j6Byn178HKgic+VGTGre9C9hmpOMAo6x/OPXze4eJxx+ObF05GoS5CZL7x6Vy2epHU41uXfRHzJp9EHJ7ELBKX4chwZdxkRtZ3pkNVhKxDQqSiYuMkoTyCsi7PGtyAa6aPR49cDlYyoC4+xUtEkCddMfUzmD6oHgbMiyEzDITBzMO61UQMLuYpgLBBYq5K+hkQuyJMHruYKgcwrHc9brlwCnK09Slirmmq4By+8aVzMWnEYDhfIuYSEmLUcJgQI5PpM0IZDsjBg1k2ErYlYrh5Gs/BcSXKseJfp41BvpBnhhzlXd2ezowU3gqW31GeG97IltWg2Eyl3HhX5FgXCenyMYOhZZYSMYAY1fDVIGfZr0ViUWo7Lj1zOE4/aShXoiuXqdxAF3m8vrTtXdy17hcY98+3YczCezHu+vsx+qs34541G7HujW1oTcooM7B0Vu1nnqsw+sQhmPv5sRW/ZYB4OnBWtZ0iYeaOJGHNtcYlzD5rVDAi0nX9JIjRWm7HjMX/gct+sBrfX/MiWnv1go8KiKMcSr364Lvrfo4rlq3DmV//Dj5pbadPHPXKM/PnjRqK/XErK0K5iFUYmYAMN1egtp2yeEzudyz69+zFOusKvMKy+UkMfHnJaryDApQvsJil6Pg69UI3TJEQDJgGxzpGz76YeecKLH1uLUEpurqUCevbsycm9a1nsL4rNStzRidHkncl3HHVJXTb5dwwoD7BvAdW4dW9H0O5f5S2PHdVNbd2RhbUR9xXd728Fb/muyVmNoOhTg9LWY574fYrL4ZjMrP5xqvtO9tTtcjy3pMvDhEz1cl6pUscWPnqVryy+0NkNnzCrKqEPiOCckMHYhKDTqX/URtwzo3fQ8mMgHMqNquZee7NFe3JN3Rmo7N9B8cN0pkkxhknD4M6M1FtsrqtONDejq8//lPY29LsRNwLErGe+P0i3FvC4y/it0vOssy2I0Vs25gdi/u4R3725nZqVts9vO24oU8ZejxAm+BKiJVhFV5nWQEzlhK3RGgr6pM2eK4AOq7DGyw6rN3yFiJOARQD63L4qxEDWXICoQ3lt874Ab0xvH9PIBJ8fsTxmHlCP5wzdAB613cLxpzz+MmOnaF9tEdPKZoLWDHYSohG7Esgp46cUSjJMztWownHurGdJ4iuDTvslTyNJlDOHXBcf1w/YyqG9j0WanuAvw3s0+DDt3fihWtmo/mMkXjh9Tcx89xGLP3bWXyvCMrUW/nya0wu66trR6grF7lKHjFX03MVYvpLONeIZwS3BJ+sWigHWaI0pZC4SHCMhL3at+I/Vz2FEoP0VNv49rto5yn02T4NSKSEf5h6Jp578VUMGz0ShVyEvW0x5nxpFj7Yuw996urQOGwwCkkUNnKZpRpDa7oREdTxoEgH6Uioxy+EtA+whDyUpRIzolSYQJl9MMq0X/sp1P+4xNWz2mSblY+pN9yCuedPC+U0+4wxWLnpbdgqCr/v7bdCDwEKcYxnt25Hd35Ks0s3ioQvQLNX2xPguA/EgCOB8J/yHWUYjRxMwKCMg5eyfkUEJTtN2O/qVlXEzL4LenRPo0VfwEtbtmLFnEtxgEn5xXu7sPa111AqlrBr917Mf+Rp3PD403hrzx5se2cbc56gT0HQPVdAxH+1fCVJgmIUwdM+XQYOYs7IgdlLo/PwzLwy857OfZ4vJZuBLi6JIJHVrg9AlNlxOYd/X/sKcgWHWf/2EAMESlEeZ998Dzbu2I4HvtyERTMa8d7ufdi0ax/nKb4wdhRnhgzWdCQCtHEFEMo7oU7m0yOsgPLoywg0ZYpGrRFDYyCcUftmcFJqR4kpsKAbhw/ELRd8DgtnTMMT//Mi3m8lQDoFT5q2vGDVtl244L7l+MdH1mDVlu0o0XaOn7dTTxoCFzJa241JD4gjWBYpy/UQ1rTP7ZMHNFdFpgwuWwEiDN8s1KAS83cMgwBr09izr+/AvIdXY8YdD+LGZ36OyNcFm0Lbonl4lojzDgk3oOfcmMkqtH2M8ScMQddemFIi3PjGDiKgFm0ZVvXMbqXN/BAKXzBKErGouDMlwXs8LdSQcWqtO5IIzdMmIx/bsibIMQ/8BALq89B8CXFEO+GgLBMuSWII7TIqmlOc0OsYPDf/q4gcIAwPNS6l7AD32CftB4GwmjE5iUkA7YGYnSl5AjWe0BX3sD2xY/cu2He5yVHjYi4xsKEBoAXlKnjWqXAmCEYDJA0t5dxq+577bNRxfbFw2tnonc8jF6JmFNTrfJvu3LvuQ5yPuD9B64oMn6d1D2X5IYFYdOQgKR0QFdq4Nw5SbkF1Nmx9x5LoV+dYywYROIZscdMX0L17hEjLsM+HyJaaLhztRPyjr4sS9D+4D0svn4WzTx5hZrok5WGy70AbXti1B0JfGTblywwEbhiNnFr2j6AEnkfkV26/PdVF7WvC8OE47ZgcJv/5cbj/ki+iaeTJeKx5Fr4186/xmQF/gga0ovvBD/lHrB5omXkeHr3kIqxd3IL6qBtEJFBty8pUejz4ykYUIu5PJvNwnJ6bmmXJRLlQW+IROJclcKtVyl7aX6SEqUXtK8cgV15zNZbMvhjjhw5lngTDBg3CjFNH4qEr/wYvX/c1vL54IR6d9xU0nzoCo48fgrw4OKltL5MmzP6L/M66/Vn+d0COYBlOiquCk9iyPg8GhWcdGyUV7p2H+SiVy/jgf/dndmtykQjCf2GQWXVsOPZTmT1dCCyVcfA33JbpmH87vXvTVhS4R6zmPXEl4mHc9ltaFoqEe8+F17K95UhcF1gfTLoZctw8v9zx7lFX4Tfg+Z2H27gH5y5Zhh+/+kuUhJVvWAI2wib3BGfYDDxY+g7MFjmoSvKBlEbsq88xwl+zTDx1OPAHvQ1YO0vnO6t/jNU7d0J5qoGpO0SACCPikhg2UNfGHHieiv1I4EJDGC4c0kt4ikdY8czTQBphKv4DPD3BlJIS5jy0FLet4w8kAhdmGuLpjaBBIk5Fwn6GkTLKWULpm1cJV5l5DTuemMntuenD98ES5MTad2sbD9wwr/b40aTcfYSk+Nn2tzH9zrvwzLZtKNTlmC9P+Am5kscpMYnKQDXMqMiI0cFOHEacOnIpo8ziVK5Krp6/qCridBCcFiPmN/rWjz7CaYsX4d61P0WRf0WL+eWY6RyNG6wif9D/hF+qVz/wIJp+8AC2f8LDwkqEWQXLxPzD2oeRSY1sJFsBvo6VgL2VD5fMk8yBZV9ZWvax1s7NY5+1Frf3Hm38PL7mvntx7p13oljogUVr12Lk/Pl4n0EkDEyZLfAybmTzEmgI+gB/D7xVLOL0+dei+YkV+NE7b8K5CLYplb7Nv+cpGHjWJ1fi9MSjTLaNZdx5LxcFf1weTwLJBgPx7XmQgKbcdiv+6eHl+JcVy3DFow/j1Ouvw2M7P0AbDXu+TJTAy917oPEbN+GUGxbhkkd+iDkP/xBzOeeqR5bh6uXLcfmy5Zhx/xKMalmIKd++CR/X51iaEcN0hGTheSh9owtSrgoVoeHh+fRU9Re5SPQ9y3Y1BUNUNZktzLsH92PZ1s1YumUz/mvz6yh274Yk1L0nAIXpeyQocrn3c8ILmzdh5ZZNeJz8R5s3Y+Ubv8Kzb/4Kr3ywA6WccCWsDA4ns4GKz+q2yTr3TWbVZtjd+wtaNtDUGtC5kRMHIVm7mkye9W3cyPoCAWoRjQrtCIQBgpcEMjtCOZD2M27yrC1V4wIBahBXZI1hd+C1a0HLFNV4Q2zbk29BJcE+mkiUm5RLxs9Y9o+QUybMfmd5QrnJEs62gyKzE9P272ufNjfsXLBwCqF3HPrYdd1NExnNBo0Ung37rDDyPEMdl9azNBIj9m1cqRPk7Ac5x0xuesw5tCJHZa6K0pniU7C/Yc+CmyYaeCPCMJbSbg6IxmtgG8l7oEKhBq1dkSs3dqBKP+izbTJrB17Rz+YaV64j+BcK08lsG7cx45nc5geizQ65tTVZs2fB4g7whvqwAEyw+9pvT+GST6Szi8KbUBhIhUSssLO+vRVZnzyCj9Bj9jvLQt8CMCcVe0FW1e7Kfoolmbh7wTen2PRq+j8AAAD//2q0ANAAAAAGSURBVAMA5Tgs3bzoq4sAAAAASUVORK5CYII=';
  const DOCK_ICON_MASK_DATA_URL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAQdSURBVGhD7Zlb6GVjGMbHsWlGuDIjOUyYC3Jhys0MRm6cC0VJJBcuHMaEJDUirgySYyRJoeEChZymRqGMJpPDBcppHEfGoZz1e/Ty7nz/Z39r77X2f+/tZv9qtff+1nqf9117fYf3/daCBTNmzJg3knaWdDRwLfAE8DrwBbCjOD4GXgPuB84FlrjO1AGWS7oeeE8diZuS9DhwkutOHGAf4B7gVw9sFICXgaPcz0QAzge+8iDmC/BnPE33N1aAu93xuAFeBPZ03/MiBIHn3NmkyElgfDchaZM7mTTAq5L28lg6A9zn4tMCeMHj6YSki1x02gDrPK5WAPsDv7hgW4BtwId5bPPzbQF+Bw7x+IYCbHCxYQCfAlcDR0halCt0HIuiLc+943bDAJ7y+AaSAXQCWN9m5pC0C3Al8JtrDCJicq1GgDtcYBDAWtcYBrAK+MS1moiYXKOKpIXA5y7QRHQL12hLpA/Az65ZI2Na6Bp9AMe7cRPAK27fFeAy120iYnP7PoAb3bAJ4Bi374qkndoObOAGt+8D2OiGNYA33XZUgDWuXwN41m37ALa6YQ3gqsIm0utbgcNM6wrgnPy+Jroc8IakC+y6ZcAf7sMBNpd2VYDtbujwL6t7Njnwv4tMstA5PK89EXggdIFLgYuBb4CbC/vdY8FzPw7wdc+mkayUBhJzeKzUZndhnluWv5+Of1zSAWkWlduKPG7LtqWF/Zb/PNQBvi99Vol/0g2dLGjmZIqSdsuncEs8kbzuSGBlfn83j/cz2E3AoYXfNjewo/RZpeUT2OJ2QXQPST8Aj0Wg2RbjI57Yw9FVok3SrsApkvbO32270Hb32UfkM27oNN1AkHl8XHN20XYa8GUeG3PajCfwT+oh6aCWg3jrHGc1YqS7oZNbJIsLm8XAGcCBwIPAR5HzlLqS9pB0FnB5dK3yXLS5jxpx86VdlTbrQOxGAPv2bDLbfD7GRvbzFXNVm8nu0yrdjkXW7fsA7nRDJ/v08ortft42DEnXuH4TbVOJGIhDAU52264AJ0TB4to18ikNT+YkHefGNYDr3LYL8Qd0qQliS9I1quQWyrcu4HgulCvsyrKtRuqvd71hdBlX4eQlF3AynVgVCxpwb9G+ATgTODgGaJaUSyP1iPShzTTtjFJSrnORGrG0N20zAn/ldBtF/Y9+vi1R8HQu6oFjXej/Igoej28oXebmSQI84rG1BnjGBadJpCTlat8Z4CYXnRZj2dyVdLoLTwPg0XkHH0Ql5eKTBPgpkjqPY2Sivo2p0B31yG3EU0fZgizJxDAy2G5T5TDiLaI76wE8GaVice15wNt+3SCAz4C7aknhWMj9mkuyCInXpB9IeihWX782yCorkrPbcwbZHIVPDsi38jNewcar2NVRH7jGjBkzuvM3ozB5ET/m9vEAAAAASUVORK5CYII=';
  const SUPPORTER_IMAGE_URL = (() => {
    try {
      return chrome.runtime.getURL('icons/supporter.gif');
    } catch (error) {
      return '';
    }
  })();
  const TELEGRAM_ICON_DATA_URL = 'data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyB3aWR0aD0iODAwcHgiIGhlaWdodD0iODAwcHgiIHZpZXdCb3g9IjAgMCAyNCAyNCIgdmVyc2lvbj0iMS4xIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHhtbG5zOnhsaW5rPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5L3hsaW5rIj4NCiAgICA8dGl0bGU+dGVsZWdyYW1fZmlsbDwvdGl0bGU+DQogICAgPGcgaWQ9Iumhtemdoi0xIiBzdHJva2U9Im5vbmUiIHN0cm9rZS13aWR0aD0iMSIgZmlsbD0ibm9uZSIgZmlsbC1ydWxlPSJldmVub2RkIj4NCiAgICAgICAgPGcgaWQ9IkJyYW5kIiB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtNjcyLjAwMDAwMCwgLTQ4LjAwMDAwMCkiPg0KICAgICAgICAgICAgPGcgaWQ9InRlbGVncmFtX2ZpbGwiIHRyYW5zZm9ybT0idHJhbnNsYXRlKDY3Mi4wMDAwMDAsIDQ4LjAwMDAwMCkiPg0KICAgICAgICAgICAgICAgIDxwYXRoIGQ9Ik0yNCwwIEwyNCwyNCBMMCwyNCBMMCwwIEwyNCwwIFogTTEyLjU5MzQ5MDEsMjMuMjU3ODQxIEwxMi41ODE5NDAyLDIzLjI1OTUxMzEgTDEyLjUxMDg3NzcsMjMuMjk1MDQzOSBMMTIuNDkxODc5MSwyMy4yOTg3NDY5IEwxMi40OTE4NzkxLDIzLjI5ODc0NjkgTDEyLjQ3NjcxNTIsMjMuMjk1MDQzOSBMMTIuNDA1NjU0OCwyMy4yNTk1MTMxIEMxMi4zOTU4MjI5LDIzLjI1NjM2NjIgMTIuMzg3MDQ5MywyMy4yNTkwMjM1IDEyLjM4MjE0MjEsMjMuMjY0OTA3NCBMMTIuMzc4MDMyMywyMy4yNzU4MzEgTDEyLjM2MDk0MSwyMy43MDMxMDk3IEwxMi4zNjU4OTQ3LDIzLjcyMzQ5OTQgTDEyLjM3NjkwNDgsMjMuNzM1NzEzOSBMMTIuNDgwNDc3NywyMy44MDk2OTMxIEwxMi40OTUzNDkxLDIzLjgxMzYxMzQgTDEyLjQ5NTM0OTEsMjMuODEzNjEzNCBMMTIuNTA3MTE1MiwyMy44MDk2OTMxIEwxMi42MTA2OTAyLDIzLjczNTcxMzkgTDEyLjYyMzI5MzgsMjMuNzE5NjczMyBMMTIuNjIzMjkzOCwyMy43MTk2NzMzIEwxMi42MjY2NTI3LDIzLjcwMzEwOTcgTDEyLjYwOTU2MSwyMy4yNzU4MzEgQzEyLjYwNzU3MjQsMjMuMjY1NzAxMyAxMi42MDEwMTEyLDIzLjI1OTI5OTMgMTIuNTkzNDkwMSwyMy4yNTc4NDEgTDEyLjU5MzQ5MDEsMjMuMjU3ODQxIFogTTEyLjg1ODM5MDYsMjMuMTQ1Mjg2MiBMMTIuODQ0NTQ4NSwyMy4xNDczMDcyIEwxMi42NTk4NDQzLDIzLjIzOTY1OTcgTDEyLjY0OTg4MjIsMjMuMjQ5OTA1MiBMMTIuNjQ5ODgyMiwyMy4yNDk5MDUyIEwxMi42NDcxOTQzLDIzLjI2MTExMTQgTDEyLjY2NTA5NDMsMjMuNjkwNjM4OSBMMTIuNjY5OTM0OSwyMy43MDM0MTc4IEwxMi42Njk5MzQ5LDIzLjcwMzQxNzggTDEyLjY3ODM4NiwyMy43MTA0OTMxIEwxMi44NzkzNDAyLDIzLjgwMzIzODkgQzEyLjg5MTQyODUsMjMuODA2ODk5OSAxMi45MDIyMzMzLDIzLjgwMjk4NzUgMTIuOTA3ODI4NiwyMy43OTUyMjY0IEwxMi45MTE4MjM1LDIzLjc4MTE2MzkgTDEyLjg3NzY3NzcsMjMuMTY2NTMzMSBDMTIuODc1Mjg4MiwyMy4xNTQ1ODk3IDEyLjg2NzQxMDIsMjMuMTQ3MDAxNiAxMi44NTgzOTA2LDIzLjE0NTI4NjIgTDEyLjg1ODM5MDYsMjMuMTQ1Mjg2MiBaIE0xMi4xNDMwNDczLDIzLjE0NzMwNzIgQzEyLjEzMzIxNzgsMjMuMTQyMzkyNSAxMi4xMjIxNzYzLDIzLjE0NTI2MDYgMTIuMTE1NjM2NSwyMy4xNTI1OTU0IEwxMi4xMDk5MTczLDIzLjE2NjUzMzEgTDEyLjA3NTc3MTQsMjMuNzgxMTYzOSBDMTIuMDc1MTMyMywyMy43OTI2NjM5IDEyLjA4MjgwOTksMjMuODAxODYwMiAxMi4wOTI2NDgxLDIzLjgwNDU2NzYgTDEyLjEwODI1NiwyMy44MDMyMzg5IEwxMi4zMDkyMTA2LDIzLjcxMDQ5MzEgTDEyLjMxODY0OTcsMjMuNzAyNDM0NyBMMTIuMzE4NjQ5NywyMy43MDI0MzQ3IEwxMi4zMjI1MDQzLDIzLjY5MDYzODkgTDEyLjM0MDQwMSwyMy4yNjExMTE0IEwxMi4zMzcyNDUsMjMuMjQ4NTE3NiBMMTIuMzM3MjQ1LDIzLjI0ODUxNzYgTDEyLjMyNzc1MzEsMjMuMjM5NjU5NyBMMTIuMTQzMDQ3MywyMy4xNDczMDcyIFoiIGlkPSJNaW5nQ3V0ZSIgZmlsbC1ydWxlPSJub256ZXJvIj4KDTwvcGF0aD4NCiAgICAgICAgICAgICAgICA8cGF0aCBkPSJNMTkuNzc3Myw0LjQyOTg0IEMyMC44NjUyLDMuOTcxNzcgMjIuMDMxNSw0Ljg5MTcgMjEuODM5NCw2LjA1NjM5IEwxOS41NzA1LDE5LjgxMzEgQzE5LjM1MTcsMjEuMTM5NSAxNy44OTQ5LDIxLjkwMDYgMTYuNjc4LDIxLjIzOTYgQzE1LjY1OTcsMjAuNjg2NSAxNC4xNDg5LDE5LjgzNTIgMTIuNzg3MywxOC45NDU1IEMxMi4xMDc0LDE4LjUwMTIgMTAuMDI1NSwxNy4wNzY2IDEwLjI4MTQsMTYuMDYyNSBDMTAuNTAwMiwxNS4xOTU0IDE0LjAwMDEsMTEuOTM3NSAxNi4wMDAxLDEwIEMxNi43ODU3LDkuMjM4OTMgMTYuNDI3OSw4Ljc5OTI2IDE1LjUwMDEsOS41IEMxMy4xOTg1LDExLjIzODMgOS41MDMzMiwxMy44ODEyIDguMjgxMzYsMTQuNjI1IEM3LjIwMzIzLDE1LjI4MTIgNi42NDAzMSwxNS4zOTMyIDUuOTY4ODYsMTUuMjgxMiBDNC43NDI3MywxNS4wNzY5IDMuNjA1OTYsMTQuNzYwNSAyLjY3Nzg4LDE0LjM3NTggQzEuNDIzNTEsMTMuODU1OCAxLjQ4NDYxLDEyLjEzMiAyLjY3NzAzLDExLjYzIEwxOS43NzczLDQuNDI5ODQgWiIgaWQ9Iui3r+W+hCIgZmlsbD0iIzA5MjQ0QiI+Cg08L3BhdGg+DQogICAgICAgICAgICA8L2c+DQogICAgICAgIDwvZz4NCiAgICA8L2c+DQo8L3N2Zz4=';
  const AD_RULES = globalThis.YEMENYU_AD_RULES || { selectors: [] };

  const settings = { ...DEFAULTS };
  const normalizeBoolean = (value, fallback) => (typeof value === 'boolean' ? value : fallback);

  let dockObserver = null;
  let dockTimer = 0;
  let adObserver = null;
  let adSweepTimer = 0;
  let panelHost = null;
  let panelShadow = null;
  let panelReturnFocus = null;
  let themeStyleEl = null;
  let updateState = null;
  let updateChecking = false;
  let profileLookupPending = false;
  let profileLookupRequestId = 0;
  let profileLookupTimer = 0;
  let fontSaveTimer = 0;
  let customFontFace = null;
  let customFontLoaded = false;
  let customFontLoadError = '';
  let customFontLoading = null;
  let accentSaveTimer = 0;
  let accentHsv = { h: 211, s: 1, v: 1 };
  let supportUserId = '';
  let supportReturnFocus = null;
  let supportStatusTimer = 0;
  let supportCopyTimer = 0;
  let toastHost = null;
  let toastShadow = null;
  let toastTimer = 0;
  let badges = {};
  let badgeDirectory = new Map();
  let badgeImageDirectory = new Map();
  let badgeAliasDirectory = new Map();
  let badgeAliasesDetailed = new Map();
  let badgeObserver = null;
  let badgeAnnotateTimer = 0;
  let badgeDirectoryTimer = 0;
  let badgeRefreshTimer = 0;
  let badgeDirectoryLoaded = false;
  let badgeDirectoryLoading = false;
  let badgeViewerId = '';
  let snowCanvas = null;
  let snowContext = null;
  let snowHost = null;
  let snowParticles = [];
  let snowRaf = 0;
  let snowLastTime = 0;
  let snowEnsureTimer = 0;
  let snowResizeObserver = null;
  let antiDeleteObserver = null;
  let antiDeleteSyncTimer = 0;
  let antiDeleteEnsureInterval = 0;
  let antiDeletePauseUntil = 0;
  let antiDeleteLastScrollAt = 0;
  let antiDeleteScrollBound = false;
  let antiDeleteLoadedChatKey = '';
  let antiDeleteObservedChatKey = '';
  let antiDeleteLoadingKey = '';
  let antiDeleteLoaded = false;
  let antiDeleteRecords = [];
  let antiDeleteCount = 0;
  let deletedOpacitySaveTimer = 0;

  function normalizeAccentColor(value) {
    if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value.trim())) {
      return value.trim().toLowerCase();
    }
    return ACCENT_DEFAULT;
  }

  function sanitizeFontFamily(value) {
    return String(value || '')
      .replace(/[\u0000-\u001f;{}<>]/g, '')
      .trim()
      .slice(0, FONT_CUSTOM_MAX_LENGTH);
  }

  function normalizeFontMode(value) {
    return FONT_MODES.includes(value) ? value : 'default';
  }

  function normalizeDeletedOpacity(value) {
    const number = typeof value === 'number' ? value : Number.parseFloat(value);
    if (!Number.isFinite(number)) {
      return DEFAULTS.deletedOpacity;
    }
    return Math.min(1, Math.max(0, number));
  }

  function normalizeUserAgentSettings(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    let preset = source.userAgentPreset;
    if (preset !== 'custom' && !USER_AGENT_PRESET_KEYS.includes(preset)) {
      preset = USER_AGENT_DEFAULT_PRESET;
    }
    const custom = typeof source.userAgentCustom === 'string'
      ? source.userAgentCustom.slice(0, USER_AGENT_MAX_LENGTH)
      : '';
    if (preset === 'custom' && custom.trim() === '') {
      preset = USER_AGENT_DEFAULT_PRESET;
    }
    return { userAgentPreset: preset, userAgentCustom: custom };
  }

  function applySettingsObject(raw) {
    const source = raw && typeof raw === 'object' ? raw : {};
    settings.antiAnalytics = normalizeBoolean(source.antiAnalytics, DEFAULTS.antiAnalytics);
    settings.noAds = normalizeBoolean(source.noAds, DEFAULTS.noAds);
    settings.hideSferumFolder = normalizeBoolean(source.hideSferumFolder, DEFAULTS.hideSferumFolder);
    const userAgent = normalizeUserAgentSettings(source);
    settings.userAgentPreset = userAgent.userAgentPreset;
    settings.userAgentCustom = userAgent.userAgentCustom;
    settings.customAccent = normalizeBoolean(source.customAccent, DEFAULTS.customAccent);
    settings.accentColor = normalizeAccentColor(source.accentColor);
    settings.fontMode = normalizeFontMode(source.fontMode);
    settings.fontCustom = sanitizeFontFamily(source.fontCustom);
    settings.fontFile = typeof source.fontFile === 'string' ? source.fontFile.slice(0, 255) : '';
    settings.snowEffect = normalizeBoolean(source.snowEffect, DEFAULTS.snowEffect);
    settings.antiDelete = false;
    settings.deletedOpacity = normalizeDeletedOpacity(source.deletedOpacity);
    settings.deletedIconColor = normalizeHexColor(source.deletedIconColor) || DEFAULTS.deletedIconColor;
  }

  function getEffectiveAccentColor() {
    return settings.customAccent ? normalizeAccentColor(settings.accentColor) : ACCENT_DEFAULT;
  }

  function getEffectiveUserAgent() {
    if (settings.userAgentPreset === 'custom') {
      const custom = (settings.userAgentCustom || '').trim();
      if (custom) {
        return custom;
      }
      return USER_AGENT_PRESETS[USER_AGENT_DEFAULT_PRESET];
    }
    return USER_AGENT_PRESETS[settings.userAgentPreset] || USER_AGENT_PRESETS[USER_AGENT_DEFAULT_PRESET];
  }

  function getEffectiveFontStack() {
    if (settings.fontMode === 'system') {
      return SYSTEM_FONT_STACK;
    }
    if (settings.fontMode === 'custom') {
      if (settings.fontFile) {
        if (customFontLoaded) {
          return `"${FONT_FILE_FAMILY}", ${SYSTEM_FONT_STACK}`;
        }
        return DEFAULT_FONT_STACK;
      }
      const custom = sanitizeFontFamily(settings.fontCustom);
      if (custom) {
        return custom;
      }
    }
    return DEFAULT_FONT_STACK;
  }

  function normalizeHexColor(value) {
    let text = String(value || '').trim().toLowerCase();
    if (!text.startsWith('#')) {
      text = `#${text}`;
    }
    if (/^#[0-9a-f]{3}$/.test(text)) {
      text = `#${text[1]}${text[1]}${text[2]}${text[2]}${text[3]}${text[3]}`;
    }
    return /^#[0-9a-f]{6}$/.test(text) ? text : null;
  }

  function hexToRgb(hex) {
    const match = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex);
    if (!match) {
      return { r: 0, g: 122, b: 255 };
    }
    return {
      r: Number.parseInt(match[1], 16),
      g: Number.parseInt(match[2], 16),
      b: Number.parseInt(match[3], 16)
    };
  }

  function rgbToHsv(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const delta = max - min;
    let h = 0;
    if (delta !== 0) {
      if (max === rn) h = ((gn - bn) / delta) % 6;
      else if (max === gn) h = (bn - rn) / delta + 2;
      else h = (rn - gn) / delta + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { h, s: max === 0 ? 0 : delta / max, v: max };
  }

  function hsvToRgb(h, s, v) {
    const c = v * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = v - c;
    let r = 0;
    let g = 0;
    let b = 0;
    if (h >= 0 && h < 60) { r = c; g = x; b = 0; }
    else if (h < 120) { r = x; g = c; b = 0; }
    else if (h < 180) { r = 0; g = c; b = x; }
    else if (h < 240) { r = 0; g = x; b = c; }
    else if (h < 300) { r = x; g = 0; b = c; }
    else { r = c; g = 0; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }

  function hsvToHex(h, s, v) {
    const rgb = hsvToRgb(h, s, v);
    return `#${[rgb.r, rgb.g, rgb.b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
  }

  function applyTheme() {
    const root = document.documentElement;
    if (!root) {
      return;
    }
    const accent = getEffectiveAccentColor();
    const rgb = hexToRgb(accent);
    const fontStack = getEffectiveFontStack();
    root.style.setProperty('--yemax-accent', accent);
    root.style.setProperty('--yemax-accent-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
    root.style.setProperty('--yemax-font', fontStack);
    root.style.setProperty('--yemax-deleted-opacity', String(normalizeDeletedOpacity(settings.deletedOpacity)));
    root.style.setProperty('--yemax-deleted-icon-color', normalizeHexColor(settings.deletedIconColor) || DEFAULTS.deletedIconColor);
    root.style.setProperty('--yemax-telegram-mask', `url("${TELEGRAM_ICON_DATA_URL}")`);
    if (!themeStyleEl || !themeStyleEl.isConnected) {
      themeStyleEl = document.createElement('style');
      themeStyleEl.id = 'yemax-theme-vars';
      (document.head || document.documentElement).appendChild(themeStyleEl);
    }
    const fontOverride = settings.fontMode === 'default' ? '' : `--font: ${fontStack} !important;`;
    const hoverColor = `color-mix(in srgb, ${accent} 72%, white)`;
    const pressedColor = `color-mix(in srgb, ${accent} 85%, black)`;
    themeStyleEl.textContent = `:root, html, body, #app, .app { --controls-active: ${accent} !important; --button-primary: ${accent} !important; --stroke-themed: ${accent} !important; --icon-themed: ${accent} !important; --text-themed: ${accent} !important; --background-themed-fade: ${accent}29 !important; --stroke-snap-guide: ${accent} !important; --bubbles-system-button-themed: ${accent} !important; --states-bubbles-system-button-themed-hover: ${hoverColor} !important; --states-bubbles-system-button-themed-pressed: ${pressedColor} !important; --states-bubbles-system-button-themed-disabled: ${accent}7a !important; --counter-themed: ${accent} !important; --tabbar-active: ${accent} !important; --avatar-themed: ${accent} !important; --states-button-primary-hover: ${hoverColor} !important; --states-button-primary-pressed: ${pressedColor} !important; --states-icon-themed-disabled: ${accent}99 !important; ${fontOverride} }`;
  }

  function compactText(element) {
    return (element?.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function findContactsButton(nav) {
    const buttons = nav.querySelectorAll('button');
    for (const button of buttons) {
      if (button.closest(`#${BTN_ID}`)) {
        continue;
      }
      const title = button.querySelector('.title');
      if (compactText(title || button) === 'Контакты') {
        return button;
      }
    }
    return null;
  }

  function findSettingsButton(nav) {
    const buttons = nav.querySelectorAll('button');
    for (const button of buttons) {
      if (button.closest(`#${BTN_ID}`)) {
        continue;
      }
      const title = button.querySelector('.title');
      if (compactText(title || button) === 'Настройки') {
        return button;
      }
    }
    return null;
  }

  function makeDockIconSpan() {
    const span = document.createElement('span');
    span.className = 'yemenyu-dock-icon';
    span.setAttribute('aria-hidden', 'true');
    span.style.cssText = [
      'display:block',
      'width:24px',
      'height:24px',
      'background-color:currentColor',
      `-webkit-mask:url("${DOCK_ICON_MASK_DATA_URL}") center/24px 24px no-repeat`,
      `mask:url("${DOCK_ICON_MASK_DATA_URL}") center/24px 24px no-repeat`
    ].join(';');
    return span;
  }

  function installDockIcon(dockButton) {
    const holder = dockButton.querySelector('.icon div[style*="width"]')
      || dockButton.querySelector('.icon > div')
      || dockButton.querySelector('.icon');
    if (!holder) {
      return;
    }
    holder.replaceChildren(makeDockIconSpan());
    dockButton.dataset.yemenyuIcon = 'mask';
  }

  function createDockButton(settingsButton) {
    const button = settingsButton.cloneNode(true);
    button.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
    button.id = BTN_ID;
    button.type = 'button';
    button.dataset.yemenyu = '1';
    button.removeAttribute('aria-labelledby');
    button.removeAttribute('aria-haspopup');
    button.removeAttribute('aria-expanded');
    button.removeAttribute('aria-controls');
    button.setAttribute('aria-label', 'Йеменю — настройки расширения');
    button.setAttribute('title', 'Йеменю');
    button.classList.remove('button--active');

    const title = button.querySelector('.title');
    if (title) {
      title.textContent = 'Йеменю';
    } else {
      const textNode = [...button.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (textNode) {
        textNode.textContent = ' Йеменю';
      } else {
        const span = document.createElement('span');
        span.className = 'title';
        span.textContent = 'Йеменю';
        button.appendChild(span);
      }
    }

    installDockIcon(button);

    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      togglePanel(button);
    });

    return button;
  }

  function ensureDockButton() {
    const nav = document.querySelector('nav.navigation');
    if (!nav) {
      return;
    }
    const contacts = findContactsButton(nav);
    if (!contacts || !contacts.parentElement) {
      return;
    }
    const existing = document.getElementById(BTN_ID);
    if (existing && existing.isConnected && existing.parentElement === contacts.parentElement && existing.nextElementSibling === contacts) {
      if (existing.dataset.yemenyuIcon !== 'mask' || !existing.querySelector('.yemenyu-dock-icon')) {
        installDockIcon(existing);
      }
      return;
    }
    const settingsButton = findSettingsButton(nav);
    if (!settingsButton) {
      return;
    }
    const button = createDockButton(settingsButton);
    if (existing) {
      existing.remove();
    }
    contacts.parentElement.insertBefore(button, contacts);
  }

  function scheduleEnsureDockButton() {
    if (dockTimer) {
      return;
    }
    dockTimer = window.setTimeout(() => {
      dockTimer = 0;
      ensureDockButton();
      applyFolderVisibility();
    }, 60);
  }

  function startDockObserver() {
    if (dockObserver || !document.documentElement) {
      return;
    }
    dockObserver = new MutationObserver(scheduleEnsureDockButton);
    dockObserver.observe(document.documentElement, { childList: true, subtree: true });
    ensureDockButton();
  }

  function collectAdElements() {
    const found = new Set();
    for (const selector of AD_RULES.selectors || []) {
      try {
        document.querySelectorAll(selector).forEach((element) => found.add(element));
      } catch (error) {
      }
    }
    if (typeof AD_RULES.findAds === 'function') {
      try {
        const extra = AD_RULES.findAds(document) || [];
        for (const element of extra) {
          if (element instanceof Element) {
            found.add(element);
          }
        }
      } catch (error) {
      }
    }
    return found;
  }

  function sweepAds() {
    if (!settings.noAds || !document.documentElement) {
      return;
    }
    for (const element of collectAdElements()) {
      if (!element.isConnected || element.closest(`#${PANEL_ID}`)) {
        continue;
      }
      if (!element.hasAttribute(HIDDEN_ATTR)) {
        element.setAttribute(HIDDEN_ATTR, '1');
      }
    }
  }

  function restoreHiddenAds() {
    document.querySelectorAll(`[${HIDDEN_ATTR}]`).forEach((element) => {
      element.removeAttribute(HIDDEN_ATTR);
    });
  }

  function scheduleAdSweep() {
    if (adSweepTimer || !settings.noAds) {
      return;
    }
    adSweepTimer = window.setTimeout(() => {
      adSweepTimer = 0;
      sweepAds();
    }, 80);
  }

  function startAdObserver() {
    if (adObserver || !document.documentElement) {
      return;
    }
    adObserver = new MutationObserver(scheduleAdSweep);
    adObserver.observe(document.documentElement, { childList: true, subtree: true });
  }

  function stopAdObserver() {
    if (adObserver) {
      adObserver.disconnect();
      adObserver = null;
    }
    if (adSweepTimer) {
      window.clearTimeout(adSweepTimer);
      adSweepTimer = 0;
    }
  }

  function applyNoAds() {
    const root = document.documentElement;
    if (!root) {
      return;
    }
    root.classList.toggle(NO_ADS_CLASS, settings.noAds);
    if (settings.noAds) {
      startAdObserver();
      sweepAds();
      scheduleAdSweep();
    } else {
      stopAdObserver();
      restoreHiddenAds();
    }
  }

  function normalizeFolderTitle(value) {
    return String(value || '')
      .replace(/[\u200b-\u200d\ufeff]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase()
      .replace(/ё/g, 'е');
  }

  function getFolderItemTitle(item) {
    if (!item) {
      return '';
    }
    const titled = item.querySelector('[id$="-folder-title"]');
    if (titled) {
      return titled.textContent || '';
    }
    const title = item.querySelector('.title');
    if (!title) {
      return '';
    }
    const clone = title.cloneNode(true);
    clone.querySelectorAll('.counter').forEach((node) => node.remove());
    return clone.textContent || '';
  }

  function applyFolderVisibility() {
    const root = document.documentElement;
    if (!root) {
      return;
    }
    root.classList.toggle(HIDE_SFERUM_FOLDER_CLASS, settings.hideSferumFolder);
    const items = [...document.querySelectorAll('.folders .item')];
    let hiddenActive = false;
    for (const item of items) {
      const target = item.closest('[role="listitem"]') || item;
      const title = normalizeFolderTitle(getFolderItemTitle(item));
      if (settings.hideSferumFolder && title === 'сферум') {
        if (item.querySelector('button.button--active')) {
          hiddenActive = true;
        }
        if (target.getAttribute(HIDDEN_FOLDER_ATTR) !== 'sferum') {
          target.setAttribute(HIDDEN_FOLDER_ATTR, 'sferum');
        }
      } else if (target.hasAttribute(HIDDEN_FOLDER_ATTR)) {
        target.removeAttribute(HIDDEN_FOLDER_ATTR);
      }
    }
    if (hiddenActive) {
      const allItem = items.find((item) => normalizeFolderTitle(getFolderItemTitle(item)) === 'все');
      const allButton = allItem && allItem.querySelector('button');
      if (allButton && !allButton.classList.contains('button--active')) {
        allButton.click();
      }
    }
  }

  function applyAll() {
    const root = document.documentElement;
    if (root) {
      root.setAttribute('data-yemenyu-anti-analytics', settings.antiAnalytics ? '1' : '0');
      root.setAttribute('data-yemenyu-user-agent', getEffectiveUserAgent());
      applyTheme();
      try {
        document.dispatchEvent(new Event('yemenyu:user-agent-changed'));
      } catch (error) {
      }
    }
    applyNoAds();
    applyFolderVisibility();
    applySnowEffect();
    applyAntiDeleteControl();
  }

  function getDockLeft() {
    const nav = document.querySelector('nav.navigation');
    if (!nav) {
      return 77;
    }
    const rect = nav.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 120 && rect.left <= 4 && rect.width <= 180) {
      return Math.round(rect.right);
    }
    return 77;
  }

  function syncScreenBounds() {
    if (!panelHost) {
      return;
    }
    panelHost.style.setProperty('--yemenyu-dock-left', `${getDockLeft()}px`);
  }

  const ICONS = {
    palette: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.2-.3-.4-.5-.8-.5-1.3 0-1 .8-1.7 1.8-1.7H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="7.5" cy="11.5" r="1.2" fill="currentColor"/><circle cx="10" cy="8" r="1.2" fill="currentColor"/><circle cx="14.5" cy="8" r="1.2" fill="currentColor"/><circle cx="17" cy="11" r="1.2" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M21 4 3 11l5.2 2 2 5.8 3.2-4.1L18.5 18 21 4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.2 13l10.3-7.2-7.3 8.4" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    github: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M8 8 4 12l4 4M16 8l4 4-4 4M13.5 5l-3 14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    refresh: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M20 11a8 8 0 0 0-14.8-3.5L4 9M4 5v4h4M4 13a8 8 0 0 0 14.8 3.5L20 15M20 19v-4h-4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.7-9.1C.8 8.4 2.7 5 6.1 5c2 0 3.3 1.1 4.2 2.3h3.4C14.6 6.1 15.9 5 17.9 5c3.4 0 5.3 3.4 3.8 6.9C19.5 16.4 12 21 12 21Z" fill="currentColor"/></svg>',
    copy: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="3" stroke="currentColor" stroke-width="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    coins: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3" stroke="currentColor" stroke-width="2"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" stroke="currentColor" stroke-width="2"/></svg>',
    receipt: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" stroke-width="2"/><path d="M8 8h8M8 12h8M8 16h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    fontDefault: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" stroke-width="2"/><path d="M8 8h8M12 8v8" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
    fontSystem: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M10 15l2-6 2 6M10.7 13h2.6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    fontCustom: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true"><path d="M6 3h9l4 4v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M15 3v4h4M8 13h7M11.5 10v8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };

  function radioIndicatorMarkup() {
    return '<span class="radio-indicator" aria-hidden="true"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"></circle><circle cx="12" cy="12" r="7" class="radio-pin" fill="currentColor"></circle></svg></span>';
  }

  function panelStyles() {
    return `
      :host {
        all: initial;
      }
      *, *::before, *::after {
        box-sizing: border-box;
      }
      [hidden] {
        display: none !important;
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      .screen {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        left: var(--yemenyu-dock-left, 77px);
        z-index: 2147483000;
        display: flex;
        flex-direction: column;
        background: #0f0f12;
        color: #ffffff;
        pointer-events: auto;
        font-family: var(--yemax-font, -apple-system, BlinkMacSystemFont, Roboto, system-ui, Avenir, Helvetica, Arial, sans-serif);
        -webkit-font-smoothing: antialiased;
        animation: yemenyu-screen-in 0.22s cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .topbar {
        position: relative;
        flex: 0 0 65px;
        height: 65px;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 12px 16px;
        background: #17181c;
        border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        z-index: 2;
      }
      .title {
        margin: 0;
        font-size: 16px;
        line-height: 20px;
        font-weight: 600;
        letter-spacing: 0.1px;
        color: #ffffff;
        text-align: center;
        white-space: nowrap;
      }
      .close {
        position: absolute;
        right: 14px;
        top: 50%;
        transform: translateY(-50%);
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: rgba(255, 255, 255, 0.64);
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .close:hover {
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
      }
      .close:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      .close svg {
        display: block;
        width: 20px;
        height: 20px;
      }
      .scroll {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 24px 24px 56px;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
      }
      .scroll::-webkit-scrollbar {
        width: 8px;
      }
      .scroll::-webkit-scrollbar-thumb {
        background: rgba(255, 255, 255, 0.16);
        border-radius: 999px;
      }
      .column {
        width: 100%;
        max-width: 640px;
        margin: 0 auto;
      }
      .card, .accent-card, .ua-field-card, .font-custom-card, .deleted-card {
        background: #25262d;
        border-radius: 26px;
        overflow: hidden;
      }
      .profile-id-card {
        padding: 12px 16px;
      }
      .profile-id-form {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .profile-id-input {
        flex: 1 1 auto;
        min-width: 0;
        height: 44px;
        padding: 0 14px;
        margin: 0;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        outline: none;
        background: #1b1c21;
        color: #ffffff;
        font-family: inherit;
        font-size: 16px;
        line-height: 20px;
        transition: border-color 0.15s ease, box-shadow 0.15s ease;
      }
      .profile-id-input::placeholder {
        color: rgba(255, 255, 255, 0.45);
      }
      .profile-id-input:focus-visible {
        border-color: rgba(var(--yemax-accent-rgb, 0, 122, 255), 0.7);
        box-shadow: 0 0 0 2px rgba(var(--yemax-accent-rgb, 0, 122, 255), 0.2);
      }
      .profile-id-input:read-only {
        opacity: 0.65;
        cursor: default;
      }
      .profile-id-button {
        flex: 0 0 44px;
        width: 44px;
        height: 44px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        border: 0;
        border-radius: 14px;
        background: var(--yemax-accent, #007aff);
        color: #ffffff;
        cursor: pointer;
        transition: filter 0.15s ease, opacity 0.15s ease, transform 0.12s ease;
      }
      .profile-id-button:hover:not(:disabled) {
        filter: brightness(1.08);
      }
      .profile-id-button:active:not(:disabled) {
        transform: scale(0.96);
      }
      .profile-id-button:disabled {
        opacity: 0.55;
        cursor: default;
      }
      .profile-id-button:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      .profile-id-button svg {
        display: block;
        width: 20px;
        height: 20px;
      }
      .profile-id-status {
        min-height: 18px;
        margin-top: 8px;
        font-size: 13px;
        line-height: 18px;
        color: rgba(255, 255, 255, 0.55);
      }
      .profile-id-status:empty {
        min-height: 0;
        margin-top: 0;
      }
      .profile-id-status[data-error="1"] {
        color: #ff6b6b;
      }
      .ua-field-card {
        margin-top: 12px;
      }
      .ua-custom-hint {
        margin: 0 0 10px;
        font-size: 13px;
        line-height: 18px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.45);
      }
      .snow-card {
        margin-top: 12px;
      }
      .deleted-card {
        margin-top: 12px;
        padding: 16px;
      }
      .deleted-control + .deleted-control {
        margin-top: 16px;
      }
      .deleted-control-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 10px;
      }
      .deleted-control-title {
        font-size: 16px;
        line-height: 20px;
        font-weight: 500;
        color: #ffffff;
      }
      .deleted-control-value {
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        color: rgba(255, 255, 255, 0.64);
      }
      .deleted-slider {
        width: 100%;
        height: 24px;
        margin: 0;
        accent-color: var(--yemax-accent, #007aff);
        cursor: pointer;
      }
      .deleted-color-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .deleted-color-preview {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.08);
        color: #ff6b6b;
      }
      .deleted-color-preview svg {
        display: block;
        width: 18px;
        height: 18px;
      }
      .deleted-color-input {
        width: 52px;
        height: 40px;
        padding: 0;
        border: 1px solid rgba(255, 255, 255, 0.12);
        border-radius: 12px;
        background: transparent;
        cursor: pointer;
      }
      .deleted-clear {
        appearance: none;
        width: 100%;
        min-height: 44px;
        margin-top: 16px;
        padding: 10px 16px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 16px;
        background: #1b1c21;
        color: #ffffff;
        font-family: inherit;
        font-size: 15px;
        line-height: 20px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.15s ease, opacity 0.15s ease;
      }
      .deleted-clear:hover:not(:disabled) {
        background: #24252c;
      }
      .deleted-clear:disabled {
        opacity: 0.45;
        cursor: default;
      }
      .deleted-clear:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      .deleted-meta {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 10px;
        font-size: 13px;
        line-height: 18px;
        color: rgba(255, 255, 255, 0.45);
      }
      .deleted-status {
        color: var(--yemax-accent, #007aff);
        text-align: right;
      }
      .row {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        min-height: 60px;
        padding: 4px 16px;
        margin: 0;
        cursor: pointer;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
        transition: background 0.15s ease;
      }
      .row:only-child {
        min-height: 64px;
      }
      .row:hover {
        background: rgba(255, 255, 255, 0.025);
      }
      .row + .row::before {
        content: "";
        position: absolute;
        top: 0;
        left: 16px;
        right: 16px;
        height: 1px;
        background: rgba(255, 255, 255, 0.08);
        pointer-events: none;
      }
      .row-title {
        flex: 1 1 auto;
        min-width: 0;
        padding: 8px 0;
        font-size: 16px;
        line-height: 20px;
        font-weight: 500;
        color: #ffffff;
      }
      .row-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        margin-right: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.52);
      }
      .row-icon svg {
        display: block;
        width: 24px;
        height: 24px;
      }
      .row-icon--telegram {
        background-color: currentColor;
        -webkit-mask: var(--yemax-telegram-mask) center / 24px 24px no-repeat;
        mask: var(--yemax-telegram-mask) center / 24px 24px no-repeat;
      }
      .yemax-supporter {
        display: block;
        width: 24px;
        height: 24px;
        object-fit: contain;
        flex: 0 0 auto;
      }
      .row-chevron {
        flex: 0 0 20px;
        width: 20px;
        height: 20px;
        margin-left: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.4);
        transition: transform 0.2s ease;
      }
      .link-row {
        width: 100%;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
        text-decoration: none;
      }
      .link-row:hover {
        background: rgba(255, 255, 255, 0.03);
      }
      .link-row:disabled {
        opacity: 0.55;
        cursor: default;
      }
      .link-row .row-title {
        display: block;
      }
      .toggle {
        position: relative;
        flex: 0 0 52px;
        width: 52px;
        height: 32px;
      }
      .toggle input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        cursor: pointer;
        z-index: 2;
      }
      .handle {
        position: absolute;
        inset: 0;
        width: 52px;
        height: 32px;
        border-radius: 9999px;
        background: rgba(255, 255, 255, 0.09);
        transition: background 0.2s ease;
        pointer-events: none;
      }
      .handle::after {
        content: "";
        position: absolute;
        top: 4px;
        left: 4px;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #ffffff;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
        transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .toggle input:checked + .handle {
        background: var(--yemax-accent, #007aff);
      }
      .toggle input:checked + .handle::after {
        transform: translateX(20px);
      }
      .toggle input:focus-visible + .handle {
        outline: 2px solid var(--yemax-accent, #4b9bff);
        outline-offset: 3px;
      }
      .section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-top: 28px;
        padding: 4px 0 4px 16px;
        min-height: 40px;
      }
      .section-title {
        margin: 0;
        padding-right: 16px;
        flex: 1 1 auto;
        min-width: 0;
        font-size: 17px;
        line-height: 24px;
        font-weight: 600;
        color: rgba(255, 255, 255, 0.64);
      }
      .section-note {
        flex: 0 0 auto;
        padding-right: 16px;
        font-size: 13px;
        line-height: 18px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.4);
        white-space: nowrap;
      }
      .section-note--accent {
        color: var(--yemax-accent, #4b9bff);
      }
      .ua-row {
        min-height: 60px;
      }
      .ua-row .row-title {
        padding: 8px 0;
      }
      .ua-row .after, .font-row .after {
        flex: 0 0 24px;
        width: 24px;
        height: 56px;
        margin-left: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.64);
      }
      .radio-wrap {
        position: relative;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .radio-wrap input {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        cursor: pointer;
        z-index: 2;
      }
      .radio-indicator {
        display: flex;
        flex-shrink: 0;
        color: rgba(255, 255, 255, 0.12);
        transition: color 0.15s;
        pointer-events: none;
      }
      .radio-indicator svg {
        display: block;
        width: 24px;
        height: 24px;
      }
      .radio-pin {
        transform-origin: 50% center;
        transition: transform 0.3s ease-in-out;
        transform: scale(0);
      }
      .radio-wrap input:checked ~ .radio-indicator {
        color: var(--yemax-accent, #007aff);
      }
      .radio-wrap input:checked ~ .radio-indicator .radio-pin {
        transform: none;
      }
      .radio-wrap input:focus-visible ~ .radio-indicator {
        outline: 2px solid var(--yemax-accent, #4b9bff);
        outline-offset: 3px;
        border-radius: 50%;
      }
      .ua-cell {
        padding: 4px 16px;
      }
      .ua-cell-content {
        padding: 8px 0;
        display: flex;
        flex-direction: column;
      }
      .ua-textarea-wrap {
        display: flex;
        gap: 12px;
        width: 100%;
        min-width: 200px;
        border-radius: 16px;
        position: relative;
      }
      .ua-textarea {
        flex: 1 1 0%;
        width: 100%;
        min-width: 0;
        height: 92px;
        min-height: 92px;
        padding: 16px 0;
        margin: 0;
        border: 0;
        outline: none;
        resize: none;
        overflow-y: auto;
        overflow-wrap: break-word;
        background: transparent;
        color: #ffffff;
        caret-color: var(--yemax-accent, #007aff);
        font-family: inherit;
        font-size: 16px;
        line-height: 20px;
        font-weight: 400;
        letter-spacing: 0.15px;
        scrollbar-width: thin;
      }
      .ua-textarea::placeholder, .font-custom-input::placeholder {
        color: rgba(255, 255, 255, 0.64);
      }
      .ua-textarea:focus-visible {
        outline: 2px solid rgba(var(--yemax-accent-rgb, 0, 122, 255), 0.6);
        outline-offset: 2px;
        border-radius: 8px;
      }
      .ua-counter-wrap {
        flex: 0 0 auto;
        align-self: flex-end;
        padding-bottom: 12px;
        pointer-events: none;
      }
      .ua-counter {
        color: rgba(255, 255, 255, 0.64);
        font-size: 11px;
        line-height: 16px;
        font-weight: 400;
        letter-spacing: 0.3px;
        white-space: nowrap;
      }
      .accent-card {
        padding: 16px 16px 18px;
      }
      .accent-head {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 32px;
      }
      .accent-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.64);
      }
      .accent-title {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 17px;
        line-height: 24px;
        font-weight: 600;
        color: #ffffff;
      }
      .accent-toggle {
        flex: 0 0 52px;
      }
      .accent-swatches {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        gap: 8px;
        align-items: center;
        margin-top: 14px;
        transition: opacity 0.15s ease;
      }
      .accent-card.is-disabled .accent-swatches {
        opacity: 0.45;
      }
      .accent-swatch {
        appearance: none;
        width: 100%;
        max-width: 46px;
        aspect-ratio: 1 / 1;
        padding: 3px;
        border: 3px solid transparent;
        border-radius: 50%;
        background: #0f0f12;
        display: flex;
        align-items: center;
        justify-content: center;
        justify-self: center;
        cursor: pointer;
        transition: border-color 0.15s ease, transform 0.12s ease;
      }
      .accent-swatch:hover {
        transform: scale(1.06);
      }
      .accent-swatch.is-selected {
        border-color: var(--yemax-accent, #007aff);
      }
      .accent-swatch:focus-visible {
        outline: 2px solid var(--yemax-accent, #4b9bff);
        outline-offset: 2px;
      }
      .accent-swatch-circle {
        display: block;
        width: 100%;
        height: 100%;
        border-radius: 50%;
      }
      .accent-picker {
        margin-top: 16px;
        display: flex;
        flex-direction: column;
        gap: 14px;
        transition: opacity 0.15s ease;
      }
      .accent-card.is-disabled .accent-picker {
        opacity: 0.35;
        pointer-events: none;
      }
      .accent-saturation {
        position: relative;
        height: 150px;
        border-radius: 18px;
        cursor: crosshair;
        touch-action: none;
        background:
          linear-gradient(to top, #000 0%, rgba(0, 0, 0, 0) 100%),
          linear-gradient(to right, #fff 0%, rgba(255, 255, 255, 0) 100%),
          hsl(var(--yemax-hue, 211), 100%, 50%);
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
      }
      .accent-sat-thumb {
        position: absolute;
        width: 22px;
        height: 22px;
        margin: -11px 0 0 -11px;
        border-radius: 50%;
        border: 2px solid #ffffff;
        box-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
        pointer-events: none;
      }
      .accent-hue {
        position: relative;
        height: 26px;
        border-radius: 999px;
        cursor: pointer;
        touch-action: none;
        background: linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000);
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
      }
      .accent-hue-thumb {
        position: absolute;
        top: 50%;
        width: 30px;
        height: 30px;
        margin: -15px 0 0 -15px;
        border-radius: 50%;
        border: 3px solid #ffffff;
        background: hsl(var(--yemax-hue, 211), 100%, 50%);
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.5);
        pointer-events: none;
      }
      .accent-saturation:focus-visible, .accent-hue:focus-visible {
        outline: 2px solid var(--yemax-accent, #4b9bff);
        outline-offset: 3px;
      }
      .accent-preview-row {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .accent-preview {
        flex: 0 0 40px;
        width: 40px;
        height: 40px;
        border-radius: 50%;
        border: 3px solid rgba(255, 255, 255, 0.14);
        box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12);
      }
      .accent-hex-input {
        width: 118px;
        height: 44px;
        padding: 0 14px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 14px;
        background: #1b1c21;
        color: #ffffff;
        font-family: inherit;
        font-size: 15px;
        line-height: 20px;
        letter-spacing: 0.4px;
        outline: none;
      }
      .accent-hex-input:focus {
        border-color: var(--yemax-accent, #007aff);
      }
      .accent-value-note {
        flex: 1 1 auto;
        min-width: 0;
        font-size: 13px;
        line-height: 18px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.5);
      }
      .accent-caption {
        margin: 12px 0 0;
        font-size: 13px;
        line-height: 18px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.45);
      }
      .font-row {
        cursor: pointer;
      }
      .font-row--custom {
        width: 100%;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: left;
      }
      .font-row--custom.is-open .row-chevron {
        transform: rotate(90deg);
      }
      .font-custom-card {
        margin-top: 12px;
        padding: 4px 16px 14px;
        transition: box-shadow 0.15s ease;
      }
      .font-custom-card:focus-within {
        box-shadow: 0 0 0 2px rgba(var(--yemax-accent-rgb, 0, 122, 255), 0.55);
      }
      .font-custom-input {
        display: block;
        width: 100%;
        height: 52px;
        margin: 0;
        padding: 16px 0;
        border: 0;
        outline: none;
        background: transparent;
        color: #ffffff;
        caret-color: var(--yemax-accent, #007aff);
        font-family: inherit;
        font-size: 16px;
        line-height: 20px;
        font-weight: 400;
        letter-spacing: 0.15px;
      }
      .font-custom-hint {
        margin: 4px 0 0;
        font-size: 13px;
        line-height: 18px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.45);
      }
      .font-file-upload {
        display: flex;
        align-items: center;
        gap: 10px;
        padding-top: 12px;
      }
      .font-file-input {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
      .font-file-input:focus-visible + .font-file-button {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      .font-file-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-height: 38px;
        padding: 0 16px;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 999px;
        background: #1b1c21;
        color: #ffffff;
        font-family: inherit;
        font-size: 14px;
        line-height: 18px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .font-file-button:hover {
        background: #24252c;
      }
      .font-file-accept {
        font-size: 12px;
        line-height: 16px;
        color: rgba(255, 255, 255, 0.45);
      }
      .font-file-current {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 10px;
        padding: 8px 12px;
        border-radius: 12px;
        background: #1b1c21;
        font-size: 13px;
        line-height: 18px;
        color: #ffffff;
      }
      .font-file-current-name {
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .font-file-remove {
        appearance: none;
        border: 0;
        background: transparent;
        padding: 2px 4px;
        color: var(--yemax-accent, #007aff);
        font-family: inherit;
        font-size: 13px;
        line-height: 18px;
        cursor: pointer;
      }
      .font-file-remove:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
        border-radius: 6px;
      }
      .font-file-status {
        margin-top: 8px;
        font-size: 12px;
        line-height: 16px;
        color: var(--yemax-accent, #007aff);
      }
      .font-file-status--error {
        color: #ff6b6b;
      }
      .font-custom-divider {
        margin: 14px 0 4px;
        padding-top: 12px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        font-size: 13px;
        line-height: 18px;
        color: rgba(255, 255, 255, 0.45);
      }
      .update-banner {
        margin-bottom: 16px;
        padding: 16px;
        border-radius: 26px;
        background: #25262d;
        border: 1px solid rgba(var(--yemax-accent-rgb, 0, 122, 255), 0.5);
      }
      .update-banner-head {
        display: flex;
        align-items: center;
        gap: 12px;
      }
      .update-banner-icon {
        flex: 0 0 36px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: rgba(var(--yemax-accent-rgb, 0, 122, 255), 0.18);
        color: var(--yemax-accent, #007aff);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .update-banner-icon svg {
        display: block;
        width: 20px;
        height: 20px;
      }
      .update-banner-copy {
        flex: 1 1 auto;
        min-width: 0;
      }
      .update-banner-title {
        font-size: 16px;
        line-height: 20px;
        font-weight: 600;
        color: #ffffff;
      }
      .update-banner-desc {
        margin-top: 2px;
        font-size: 13px;
        line-height: 18px;
        color: rgba(255, 255, 255, 0.64);
      }
      .update-banner-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 12px;
        margin-top: 14px;
      }
      .update-banner-notes {
        appearance: none;
        border: 0;
        background: transparent;
        padding: 8px 4px;
        color: var(--yemax-accent, #4b9bff);
        font-family: inherit;
        font-size: 14px;
        line-height: 20px;
        font-weight: 500;
        cursor: pointer;
      }
      .update-banner-btn {
        appearance: none;
        border: 0;
        border-radius: 999px;
        padding: 9px 18px;
        background: var(--yemax-accent, #007aff);
        color: #ffffff;
        font-family: inherit;
        font-size: 14px;
        line-height: 20px;
        font-weight: 600;
        cursor: pointer;
      }
      .update-banner-btn:hover {
        filter: brightness(1.08);
      }
      .update-banner-notes:focus-visible, .update-banner-btn:focus-visible {
        outline: 2px solid var(--yemax-accent, #4b9bff);
        outline-offset: 2px;
      }
      .update-status {
        margin: 8px 16px 0;
        font-size: 14px;
        line-height: 20px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.64);
      }
      .update-status--accent {
        color: var(--yemax-accent, #4b9bff);
      }
      .update-status--error {
        color: #ff6b6b;
      }
      .hint {
        margin: 20px 16px 0;
        font-size: 16px;
        line-height: 24px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.64);
        text-align: left;
        padding: 0;
      }
      .support-overlay {
        position: absolute;
        inset: 0;
        z-index: 30;
        display: flex;
        align-items: flex-end;
        justify-content: center;
      }
      .support-backdrop {
        position: absolute;
        inset: 0;
        background: rgba(0, 0, 0, 0.58);
      }
      .support-sheet {
        position: relative;
        width: min(480px, 100%);
        max-height: 88%;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        background: #17181c;
        border-radius: 26px 26px 0 0;
        box-shadow: 0 -24px 70px rgba(0, 0, 0, 0.55);
        animation: yemenyu-sheet-in 0.24s cubic-bezier(0.2, 0.8, 0.2, 1);
      }
      .support-head {
        flex: 0 0 65px;
        height: 65px;
        display: grid;
        grid-template-columns: 44px 1fr 44px;
        align-items: center;
        padding: 0 12px;
      }
      .support-head-title {
        margin: 0;
        font-size: 16px;
        line-height: 20px;
        font-weight: 600;
        text-align: center;
        color: #ffffff;
      }
      .support-close {
        appearance: none;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 0;
        border-radius: 50%;
        background: transparent;
        color: rgba(255, 255, 255, 0.64);
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        justify-self: end;
      }
      .support-close:hover {
        background: rgba(255, 255, 255, 0.08);
        color: #ffffff;
      }
      .support-close:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      .support-scroll {
        flex: 1 1 auto;
        min-height: 0;
        overflow-y: auto;
        padding: 2px 20px 16px;
        scrollbar-width: thin;
        scrollbar-color: rgba(255, 255, 255, 0.16) transparent;
      }
      .support-heart {
        width: 56px;
        height: 56px;
        margin: 2px auto 10px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .support-heart .yemax-supporter {
        width: 56px;
        height: 56px;
      }
      .support-title {
        margin: 0;
        font-size: 20px;
        line-height: 26px;
        font-weight: 600;
        text-align: center;
        color: #ffffff;
      }
      .support-desc {
        max-width: 350px;
        margin: 8px auto 16px;
        font-size: 15px;
        line-height: 20px;
        font-weight: 400;
        text-align: center;
        color: rgba(255, 255, 255, 0.64);
      }
      .support-copy-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .support-copy {
        appearance: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px 18px;
        border: 1px solid rgba(255, 255, 255, 0.06);
        border-radius: 999px;
        background: #25262d;
        color: #ffffff;
        font-family: inherit;
        font-size: 15px;
        line-height: 20px;
        font-weight: 500;
        cursor: pointer;
        transition: background 0.15s ease;
      }
      .support-copy:hover {
        background: #2c2d36;
      }
      .support-copy:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      .support-copy svg {
        display: block;
        width: 18px;
        height: 18px;
      }
      .support-id {
        min-height: 16px;
        font-size: 12px;
        line-height: 16px;
        color: rgba(255, 255, 255, 0.45);
        text-align: center;
      }
      .support-status {
        min-height: 18px;
        font-size: 13px;
        line-height: 18px;
        color: var(--yemax-accent, #4b9bff);
        text-align: center;
      }
      .support-status--error {
        color: #ff6b6b;
      }
      .support-cards {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 14px;
      }
      .support-card {
        display: flex;
        align-items: flex-start;
        gap: 14px;
        padding: 14px 16px;
        background: #25262d;
        border-radius: 18px;
      }
      .support-card-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        margin-top: 1px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: rgba(255, 255, 255, 0.52);
      }
      .support-card-icon svg {
        display: block;
        width: 24px;
        height: 24px;
      }
      .support-card-icon--badge {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        margin-top: 1px;
      }
      .support-badge-img {
        width: 24px;
        height: 24px;
      }
      .support-card-title {
        font-size: 16px;
        line-height: 20px;
        font-weight: 600;
        color: #ffffff;
      }
      .support-card-desc {
        margin-top: 4px;
        font-size: 14px;
        line-height: 19px;
        font-weight: 400;
        color: rgba(255, 255, 255, 0.64);
      }
      .support-link {
        appearance: none;
        border: 0;
        padding: 0;
        background: transparent;
        color: var(--yemax-accent, #4b9bff);
        font: inherit;
        cursor: pointer;
        text-decoration: none;
      }
      .support-link:hover {
        text-decoration: underline;
      }
      .support-footer {
        flex: 0 0 auto;
        display: flex;
        gap: 12px;
        padding: 12px 20px 16px;
        border-top: 1px solid rgba(255, 255, 255, 0.06);
        background: #17181c;
      }
      .support-btn {
        appearance: none;
        flex: 1 1 0%;
        height: 50px;
        border: 0;
        border-radius: 999px;
        font-family: inherit;
        font-size: 16px;
        line-height: 20px;
        font-weight: 600;
        cursor: pointer;
        transition: filter 0.15s ease, background 0.15s ease;
      }
      .support-btn--secondary {
        background: #25262d;
        color: #ffffff;
      }
      .support-btn--secondary:hover {
        background: #2c2d36;
      }
      .support-btn--primary {
        background: var(--yemax-accent, #007aff);
        color: #ffffff;
      }
      .support-btn--primary:hover {
        filter: brightness(1.06);
      }
      .support-btn:focus-visible {
        outline: 2px solid var(--yemax-accent, #007aff);
        outline-offset: 2px;
      }
      @keyframes yemenyu-screen-in {
        from {
          opacity: 0;
          transform: translateX(14px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }
      @keyframes yemenyu-sheet-in {
        from {
          opacity: 0;
          transform: translateY(24px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      @media (max-width: 720px) {
        .scroll {
          padding: 16px 12px 40px;
        }
        .card, .accent-card, .ua-field-card, .font-custom-card, .deleted-card, .update-banner {
          border-radius: 22px;
        }
        .close {
          right: 8px;
        }
        .support-sheet {
          width: 100%;
          max-height: 92%;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .screen, .row, .handle, .handle::after, .close, .radio-indicator, .radio-pin, .swatch, .row-chevron, .support-sheet {
          animation: none !important;
          transition: none !important;
        }
      }
    `;
  }

  function radioMarkup(preset, label) {
    const id = `yemenyu-ua-${preset}`;
    return `
      <label class="row ua-row" for="${id}">
        <span class="row-title">${label}</span>
        <span class="after">
          <span class="radio-wrap">
            <input id="${id}" type="radio" name="yemenyu-user-agent" value="${preset}" data-ua-preset="${preset}">
            ${radioIndicatorMarkup()}
          </span>
        </span>
      </label>
    `;
  }

  function fontRadioMarkup(mode, label, icon) {
    const id = `yemenyu-font-${mode}`;
    return `
      <label class="row font-row" for="${id}">
        <span class="row-icon" aria-hidden="true">${icon}</span>
        <span class="row-title">${label}</span>
        <span class="after">
          <span class="radio-wrap">
            <input id="${id}" type="radio" name="yemenyu-font-mode" value="${mode}" data-font-mode="${mode}">
            ${radioIndicatorMarkup()}
          </span>
        </span>
      </label>
    `;
  }

  function supporterBadgeMarkup(className) {
    const extra = className ? ` ${className}` : '';
    return `<img class="yemax-supporter${extra}" data-yemax-supporter-img alt="" draggable="false">`;
  }

  function hydrateSupporterImages(root) {
    if (!root || !SUPPORTER_IMAGE_URL) {
      return;
    }
    root.querySelectorAll('img[data-yemax-supporter-img]').forEach((img) => {
      if (img.getAttribute('src') !== SUPPORTER_IMAGE_URL) {
        img.src = SUPPORTER_IMAGE_URL;
      }
    });
  }

  function accentPickerMarkup() {
    const swatches = ACCENT_SWATCHES.map((item) => `
      <button class="accent-swatch" type="button" data-accent-swatch="${item.value}" aria-label="${item.label}" title="${item.label}" aria-pressed="false">
        <span class="accent-swatch-circle" style="background:${item.value}"></span>
      </button>
    `).join('');
    return `
      <div class="accent-swatches" data-yemenyu-accent-swatches role="group" aria-label="Готовые цвета">
        ${swatches}
      </div>
      <div class="accent-picker" data-yemenyu-accent-picker>
        <div class="accent-saturation" data-yemenyu-accent-sat role="slider" aria-label="Насыщенность и яркость" tabindex="0">
          <span class="accent-sat-thumb" data-yemenyu-accent-sat-thumb></span>
        </div>
        <div class="accent-hue" data-yemenyu-accent-hue role="slider" aria-label="Оттенок" tabindex="0">
          <span class="accent-hue-thumb" data-yemenyu-accent-hue-thumb></span>
        </div>
        <div class="accent-preview-row">
          <span class="accent-preview" data-yemenyu-accent-preview></span>
          <input class="accent-hex-input" type="text" maxlength="7" placeholder="#007AFF" spellcheck="false" autocomplete="off" data-yemenyu-accent-hex aria-label="HEX-цвет">
          <span class="accent-value-note" data-yemenyu-accent-note></span>
        </div>
      </div>
    `;
  }

  function supportMarkup() {
    return `
      <div class="support-overlay" data-yemenyu-support hidden>
        <div class="support-backdrop" data-yemenyu-support-close></div>
        <div class="support-sheet" role="dialog" aria-modal="true" aria-labelledby="yemenyu-support-title">
          <div class="support-head">
            <span></span>
            <h2 class="support-head-title" id="yemenyu-support-title">Подробнее</h2>
            <button class="support-close" type="button" data-yemenyu-support-close aria-label="Закрыть">${ICONS.close}</button>
          </div>
          <div class="support-scroll">
            <div class="support-heart" aria-hidden="true">${supporterBadgeMarkup()}</div>
            <h3 class="support-title">Поддержите разработку</h3>
            <p class="support-desc">Станьте спонсором разработки и получите уникальный значок в профиль.</p>
            <div class="support-copy-wrap">
              <button class="support-copy" type="button" data-yemenyu-support-copy>
                ${ICONS.copy}
                <span data-yemenyu-support-copy-label>Скопировать мой ID</span>
              </button>
              <div class="support-id" data-yemenyu-support-id></div>
              <div class="support-status" data-yemenyu-support-status aria-live="polite"></div>
            </div>
            <div class="support-cards">
              <div class="support-card">
                <div class="support-card-icon" aria-hidden="true">${ICONS.coins}</div>
                <div>
                  <div class="support-card-title">Поддержите от 200 ₽</div>
                  <div class="support-card-desc">Переведите сумму от 200 ₽ по ссылке и укажите свой ID в комментарии к донату.</div>
                </div>
              </div>
              <div class="support-card">
                <div class="support-card-icon" aria-hidden="true">${ICONS.receipt}</div>
                <div>
                  <div class="support-card-title">Пришлите чек и ваш ID</div>
                  <div class="support-card-desc">Отправьте чек или скриншот и ваш ID в Telegram <a class="support-link" href="${TELEGRAM_SUPPORT_URL}" target="_blank" rel="noopener noreferrer">@YeMaxSupportBot</a></div>
                </div>
              </div>
              <div class="support-card">
                <div class="support-card-icon support-card-icon--badge" aria-hidden="true">
                  ${supporterBadgeMarkup('support-badge-img')}
                </div>
                <div>
                  <div class="support-card-title">Получите значок</div>
                  <div class="support-card-desc">После проверки значок появится в профиле и будет виден всем.</div>
                </div>
              </div>
            </div>
          </div>
          <div class="support-footer">
            <button class="support-btn support-btn--secondary" type="button" data-yemenyu-support-close>Отмена</button>
            <button class="support-btn support-btn--primary" type="button" data-yemenyu-support-pay>Поддержать</button>
          </div>
        </div>
      </div>
    `;
  }

  function panelMarkup() {
    return `
      <div class="screen" role="dialog" aria-modal="true" aria-labelledby="yemenyu-title" data-yemenyu-screen="1">
        <header class="topbar">
          <h1 class="title" id="yemenyu-title">Йеменю</h1>
          <button class="close" type="button" data-yemenyu-close="1" aria-label="Закрыть настройки Йеменю">
            ${ICONS.close}
          </button>
        </header>
        <div class="scroll">
          <div class="column">
            <section class="update-banner" data-yemenyu-update-banner hidden>
              <div class="update-banner-head">
                <span class="update-banner-icon" aria-hidden="true">${ICONS.refresh}</span>
                <div class="update-banner-copy">
                  <div class="update-banner-title">Доступно обновление YeMax <span data-yemenyu-update-version></span></div>
                  <div class="update-banner-desc">Установлена версия <span data-yemenyu-update-current></span></div>
                </div>
              </div>
              <div class="update-banner-actions">
                <button class="update-banner-notes" type="button" data-yemenyu-update-notes>Что нового</button>
                <button class="update-banner-btn" type="button" data-yemenyu-update-install>Обновить</button>
              </div>
            </section>

            <section class="card" aria-label="Ссылки и обновления">
              <a class="row link-row" href="${TELEGRAM_CHANNEL_URL}" target="_blank" rel="noopener noreferrer">
                <span class="row-icon row-icon--telegram" aria-hidden="true"></span>
                <span class="row-title">Telegram-канал</span>
                <span class="row-chevron" aria-hidden="true">${ICONS.chevron}</span>
              </a>
              <button class="row link-row" type="button" data-yemenyu-update-check>
                <span class="row-icon" aria-hidden="true">${ICONS.refresh}</span>
                <span class="row-title">Проверить обновления</span>
                <span class="row-chevron" aria-hidden="true">${ICONS.chevron}</span>
              </button>
              <button class="row link-row" type="button" data-yemenyu-support-open>
                <span class="row-icon" aria-hidden="true">${supporterBadgeMarkup()}</span>
                <span class="row-title">Поддержать проект</span>
                <span class="row-chevron" aria-hidden="true">${ICONS.chevron}</span>
              </button>
            </section>

            <div class="section-header">
              <h2 class="section-title">Основные</h2>
            </div>
            <section class="card" aria-label="Основные настройки">
              <label class="row" for="yemenyu-opt-anti-analytics">
                <span class="row-title">Антианалитика</span>
                <span class="toggle">
                  <input id="yemenyu-opt-anti-analytics" type="checkbox" role="switch" data-setting="antiAnalytics">
                  <span class="handle" aria-hidden="true"></span>
                </span>
              </label>
              <label class="row" for="yemenyu-opt-no-ads">
                <span class="row-title">Без рекламы</span>
                <span class="toggle">
                  <input id="yemenyu-opt-no-ads" type="checkbox" role="switch" data-setting="noAds">
                  <span class="handle" aria-hidden="true"></span>
                </span>
              </label>
              <label class="row" for="yemenyu-opt-hide-sferum">
                <span class="row-title">Скрыть папку «Сферум»</span>
                <span class="toggle">
                  <input id="yemenyu-opt-hide-sferum" type="checkbox" role="switch" data-setting="hideSferumFolder">
                  <span class="handle" aria-hidden="true"></span>
                </span>
              </label>
            </section>

            <div class="section-header">
              <h2 class="section-title">Профиль по ID</h2>
            </div>
            <section class="card profile-id-card" aria-label="Открыть профиль по ID">
              <form class="profile-id-form" data-yemenyu-id-form novalidate>
                <label class="sr-only" for="yemenyu-profile-id">ID пользователя</label>
                <input class="profile-id-input" id="yemenyu-profile-id" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="20" placeholder="Введите ID пользователя" autocomplete="off" spellcheck="false" data-yemenyu-id-input>
                <button class="profile-id-button" type="submit" aria-label="Открыть профиль по ID" title="Открыть профиль по ID">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="currentColor" stroke-width="2"/><path d="M16 16l4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>
                </button>
              </form>
              <div class="profile-id-status" data-yemenyu-id-status aria-live="polite"></div>
            </section>

            <div class="section-header" id="yemenyu-ua-heading">
              <h2 class="section-title">User-Agent</h2>
            </div>
            <section class="card" role="radiogroup" aria-labelledby="yemenyu-ua-heading">
              ${radioMarkup('firefox', 'Firefox')}
              ${radioMarkup('chrome', 'Chrome')}
              ${radioMarkup('edge', 'Edge')}
              ${radioMarkup('custom', 'Свой')}
            </section>
            <section class="ua-field-card" data-yemenyu-ua-panel aria-label="Свой User-Agent" hidden>
              <div class="ua-cell">
                <div class="ua-cell-content">
                  <label class="sr-only" for="yemenyu-ua-custom">Свой User-Agent</label>
                  <div class="ua-textarea-wrap">
                    <textarea id="yemenyu-ua-custom" class="ua-textarea" rows="3" maxlength="${USER_AGENT_MAX_LENGTH}" placeholder="Введите User-Agent…" aria-describedby="yemenyu-ua-counter" data-yemenyu-ua-input="1" spellcheck="false" autocomplete="off" autocapitalize="off"></textarea>
                    <div class="ua-counter-wrap" aria-live="polite" id="yemenyu-ua-counter">
                      <div class="ua-counter">
                        <span class="sr-only" data-yemenyu-ua-sr="1">Введено 0 из ${USER_AGENT_MAX_LENGTH} символов</span>
                        <span aria-hidden="true" data-yemenyu-ua-count="1">0/${USER_AGENT_MAX_LENGTH}</span>
                      </div>
                    </div>
                  </div>
                  <p class="ua-custom-hint">Подставлен User-Agent, который был активен до переключения на свой</p>
                </div>
              </div>
            </section>

            <div class="section-header">
              <h2 class="section-title">Внешний вид</h2>
            </div>
            <section class="accent-card" aria-label="Свои цвета" data-yemenyu-accent-card>
              <div class="accent-head">
                <span class="accent-icon" aria-hidden="true">${ICONS.palette}</span>
                <span class="accent-title">Свои цвета</span>
                <label class="toggle accent-toggle" for="yemenyu-custom-accent" title="Включить или отключить свой цвет">
                  <input id="yemenyu-custom-accent" type="checkbox" role="switch" data-yemenyu-custom-accent-toggle aria-label="Свой цвет">
                  <span class="handle" aria-hidden="true"></span>
                </label>
              </div>
              ${accentPickerMarkup()}
              <p class="accent-caption" data-yemenyu-accent-caption>Выберите свой цвет или отключите его, чтобы вернуть синий #007aff</p>
            </section>
            <section class="card snow-card" aria-label="Снег на фоне чатов">
              <label class="row" for="yemenyu-opt-snow">
                <span class="row-title">Снег на фоне чатов</span>
                <span class="toggle">
                  <input id="yemenyu-opt-snow" type="checkbox" role="switch" data-setting="snowEffect">
                  <span class="handle" aria-hidden="true"></span>
                </span>
              </label>
            </section>

            <div class="section-header">
              <h2 class="section-title">Шрифт</h2>
            </div>
            <section class="card" role="radiogroup" aria-label="Шрифт">
              ${fontRadioMarkup('default', 'По умолчанию', ICONS.fontDefault)}
              ${fontRadioMarkup('system', 'Системный', ICONS.fontSystem)}
              <button class="row font-row font-row--custom" type="button" data-yemenyu-font-custom-toggle aria-expanded="false">
                <span class="row-icon" aria-hidden="true">${ICONS.fontCustom}</span>
                <span class="row-title">Свой</span>
                <span class="row-chevron" aria-hidden="true">${ICONS.chevron}</span>
              </button>
            </section>
            <div class="font-custom-card" data-yemenyu-font-custom-panel hidden>
              <div class="font-file-upload">
                <input id="yemenyu-font-file" class="font-file-input" type="file" accept=".ttf,.otf,.woff2,font/ttf,font/otf,font/woff2" data-yemenyu-font-file>
                <label class="font-file-button" for="yemenyu-font-file">Загрузить шрифт</label>
                <span class="font-file-accept">TTF, OTF или WOFF2</span>
              </div>
              <div class="font-file-current" data-yemenyu-font-file-current hidden>
                <span class="font-file-current-name" data-yemenyu-font-file-name></span>
                <button class="font-file-remove" type="button" data-yemenyu-font-file-remove>Убрать</button>
              </div>
              <div class="font-file-status" data-yemenyu-font-file-status aria-live="polite" hidden></div>
              <p class="font-custom-divider">Или укажите системный шрифт</p>
              <label class="sr-only" for="yemenyu-font-custom">Свой шрифт</label>
              <input id="yemenyu-font-custom" class="font-custom-input" type="text" maxlength="${FONT_CUSTOM_MAX_LENGTH}" placeholder="Например: Inter, Roboto, Manrope" data-yemenyu-font-input="1" autocomplete="off" spellcheck="false">
              <p class="font-custom-hint">Название должно совпадать с системным шрифтом устройства</p>
            </div>

            <p class="hint">Изменения применяются сразу</p>
          </div>
        </div>
        ${supportMarkup()}
      </div>
    `;
  }

  function updateUaCounter(length) {
    if (!panelShadow) {
      return;
    }
    const count = panelShadow.querySelector('[data-yemenyu-ua-count]');
    const sr = panelShadow.querySelector('[data-yemenyu-ua-sr]');
    if (count) {
      count.textContent = `${length}/${USER_AGENT_MAX_LENGTH}`;
    }
    if (sr) {
      sr.textContent = `Введено ${length} из ${USER_AGENT_MAX_LENGTH} символов`;
    }
  }

  function syncUaRadios(preset) {
    if (!panelShadow) {
      return;
    }
    panelShadow.querySelectorAll('input[data-ua-preset]').forEach((input) => {
      input.checked = input.value === preset;
    });
  }

  function updateUaNote() {
    if (!panelShadow) {
      return;
    }
    const note = panelShadow.querySelector('[data-yemenyu-ua-note]');
    if (!note) {
      return;
    }
    const isCustom = settings.userAgentPreset === 'custom';
    note.textContent = isCustom ? 'используется свой вариант' : 'для профессионалов';
    note.classList.toggle('section-note--accent', isCustom);
  }

  function syncUaControls(forceTextarea) {
    if (!panelShadow) {
      return;
    }
    syncUaRadios(settings.userAgentPreset);
    const panel = panelShadow.querySelector('[data-yemenyu-ua-panel]');
    if (panel) {
      panel.hidden = settings.userAgentPreset !== 'custom';
    }
    const textarea = panelShadow.querySelector('[data-yemenyu-ua-input]');
    if (textarea) {
      const customValue = settings.userAgentCustom || '';
      if (forceTextarea || panelShadow.activeElement !== textarea) {
        if (textarea.value !== customValue) {
          textarea.value = customValue;
        }
      }
      updateUaCounter(textarea.value.length);
    }
    updateUaNote();
  }

  function updateAccentPickerVisuals() {
    if (!panelShadow) {
      return;
    }
    const accent = normalizeAccentColor(settings.accentColor);
    const enabled = !!settings.customAccent;
    const card = panelShadow.querySelector('[data-yemenyu-accent-card]');
    const toggle = panelShadow.querySelector('[data-yemenyu-custom-accent-toggle]');
    const picker = panelShadow.querySelector('[data-yemenyu-accent-picker]');
    const sat = panelShadow.querySelector('[data-yemenyu-accent-sat]');
    const satThumb = panelShadow.querySelector('[data-yemenyu-accent-sat-thumb]');
    const hue = panelShadow.querySelector('[data-yemenyu-accent-hue]');
    const hueThumb = panelShadow.querySelector('[data-yemenyu-accent-hue-thumb]');
    const preview = panelShadow.querySelector('[data-yemenyu-accent-preview]');
    const hexInput = panelShadow.querySelector('[data-yemenyu-accent-hex]');
    const note = panelShadow.querySelector('[data-yemenyu-accent-note]');
    if (card) card.classList.toggle('is-disabled', !enabled);
    if (toggle) toggle.checked = enabled;
    panelShadow.querySelectorAll('[data-accent-swatch]').forEach((button) => {
      const selected = enabled && button.dataset.accentSwatch === accent;
      button.classList.toggle('is-selected', selected);
      button.setAttribute('aria-pressed', selected ? 'true' : 'false');
    });
    const hueValue = Math.round(accentHsv.h);
    if (picker) picker.style.setProperty('--yemax-hue', String(hueValue));
    if (satThumb) {
      satThumb.style.left = `${accentHsv.s * 100}%`;
      satThumb.style.top = `${(1 - accentHsv.v) * 100}%`;
    }
    if (hueThumb) {
      hueThumb.style.left = `${(accentHsv.h / 360) * 100}%`;
    }
    if (preview) preview.style.backgroundColor = accent;
    if (hexInput && panelShadow.activeElement !== hexInput) {
      hexInput.value = accent;
    }
    if (note) {
      note.textContent = enabled ? `Активный цвет ${accent}` : 'Свой цвет выключен — используется синий #007aff';
    }
    if (sat) {
      sat.setAttribute('aria-valuetext', `Насыщенность ${Math.round(accentHsv.s * 100)}%, яркость ${Math.round(accentHsv.v * 100)}%`);
    }
    if (hue) {
      hue.setAttribute('aria-valuenow', String(hueValue));
      hue.setAttribute('aria-valuetext', `${hueValue}°`);
    }
  }

  function syncAccentControls(preserveHsv) {
    if (!panelShadow) {
      return;
    }
    if (!preserveHsv) {
      const rgb = hexToRgb(normalizeAccentColor(settings.accentColor));
      accentHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    }
    updateAccentPickerVisuals();
  }

  function openFontDatabase() {
    return new Promise((resolve, reject) => {
      try {
        if (!window.indexedDB) {
          reject(new Error('IndexedDB unavailable'));
          return;
        }
        const request = indexedDB.open(FONT_FILE_DB_NAME, 1);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(FONT_FILE_STORE)) {
            db.createObjectStore(FONT_FILE_STORE, { keyPath: 'id' });
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
      } catch (error) {
        reject(error);
      }
    });
  }

  async function readStoredFont() {
    const db = await openFontDatabase();
    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(FONT_FILE_STORE, 'readonly');
        const request = tx.objectStore(FONT_FILE_STORE).get(FONT_FILE_KEY);
        request.onsuccess = () => {
          db.close();
          resolve(request.result || null);
        };
        request.onerror = () => {
          db.close();
          reject(request.error);
        };
      } catch (error) {
        try { db.close(); } catch (closeError) {}
        reject(error);
      }
    });
  }

  async function writeStoredFont(entry) {
    const db = await openFontDatabase();
    return new Promise((resolve, reject) => {
      try {
        const tx = db.transaction(FONT_FILE_STORE, 'readwrite');
        tx.objectStore(FONT_FILE_STORE).put(entry);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
        tx.onabort = () => {
          db.close();
          reject(tx.error);
        };
      } catch (error) {
        try { db.close(); } catch (closeError) {}
        reject(error);
      }
    });
  }

  async function deleteStoredFont() {
    const db = await openFontDatabase();
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(FONT_FILE_STORE, 'readwrite');
        tx.objectStore(FONT_FILE_STORE).delete(FONT_FILE_KEY);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          resolve();
        };
        tx.onabort = () => {
          db.close();
          resolve();
        };
      } catch (error) {
        try { db.close(); } catch (closeError) {}
        resolve();
      }
    });
  }

  function detachCustomFont() {
    if (customFontFace) {
      try {
        document.fonts.delete(customFontFace);
      } catch (error) {
      }
      customFontFace = null;
    }
    customFontLoaded = false;
  }

  async function registerCustomFont(buffer) {
    if (typeof FontFace !== 'function' || !document.fonts) {
      throw new Error('FontFace API unavailable');
    }
    const face = new FontFace(FONT_FILE_FAMILY, buffer, { display: 'swap' });
    await face.load();
    try {
      if (customFontFace) {
        document.fonts.delete(customFontFace);
      }
    } catch (error) {
    }
    document.fonts.add(face);
    customFontFace = face;
    customFontLoaded = true;
    customFontLoadError = '';
    return face;
  }

  async function loadStoredCustomFont() {
    if (customFontLoading) {
      return customFontLoading;
    }
    customFontLoading = (async () => {
      try {
        const entry = await readStoredFont();
        if (!entry || !entry.buffer) {
          detachCustomFont();
          customFontLoadError = 'Файл шрифта не найден';
          return false;
        }
        await registerCustomFont(entry.buffer);
        return true;
      } catch (error) {
        detachCustomFont();
        customFontLoadError = String(error && error.message ? error.message : error);
        return false;
      } finally {
        customFontLoading = null;
      }
    })();
    return customFontLoading;
  }

  function syncCustomFontWithSettings() {
    if (settings.fontMode === 'custom' && settings.fontFile) {
      if (customFontLoaded) {
        return;
      }
      loadStoredCustomFont().then((loaded) => {
        if (loaded) {
          applyAll();
        }
        syncFontControls(false);
      });
    } else {
      detachCustomFont();
      customFontLoadError = '';
    }
  }

  function setFontFileStatus(text, isError) {
    if (!panelShadow) {
      return;
    }
    const status = panelShadow.querySelector('[data-yemenyu-font-file-status]');
    if (!status) {
      return;
    }
    status.textContent = text || '';
    status.hidden = !text;
    status.classList.toggle('font-file-status--error', !!isError);
  }

  async function onFontFileChange(event) {
    const input = event.currentTarget;
    const file = input.files && input.files[0];
    if (!file) {
      return;
    }
    const extension = (file.name.split('.').pop() || '').toLowerCase();
    if (!FONT_FILE_EXTENSIONS.includes(extension)) {
      setFontFileStatus('Поддерживаются только TTF, OTF и WOFF2', true);
      input.value = '';
      return;
    }
    if (file.size > FONT_FILE_MAX_BYTES) {
      setFontFileStatus('Файл шрифта слишком большой (максимум 25 МБ)', true);
      input.value = '';
      return;
    }
    try {
      setFontFileStatus('Загрузка шрифта…', false);
      const buffer = await file.arrayBuffer();
      await registerCustomFont(buffer);
      await writeStoredFont({
        id: FONT_FILE_KEY,
        fileName: file.name,
        family: FONT_FILE_FAMILY,
        mime: file.type || '',
        size: file.size,
        buffer,
        updatedAt: Date.now()
      });
      settings.fontMode = 'custom';
      settings.fontFile = file.name;
      saveSettings({ fontMode: 'custom', fontFile: file.name });
      applyAll();
      syncFontControls(true);
      setFontFileStatus(`Шрифт «${file.name}» загружен`, false);
    } catch (error) {
      setFontFileStatus('Не удалось загрузить шрифт: неподдерживаемый или повреждённый файл', true);
    }
    input.value = '';
  }

  async function onFontFileRemove() {
    detachCustomFont();
    await deleteStoredFont();
    settings.fontFile = '';
    const manual = sanitizeFontFamily(settings.fontCustom);
    settings.fontMode = manual ? 'custom' : 'default';
    saveSettings({ fontFile: '', fontMode: settings.fontMode });
    applyAll();
    syncFontControls(true);
    setFontFileStatus('Шрифт удалён', false);
  }

  function syncFontControls(forceInput) {
    if (!panelShadow) {
      return;
    }
    panelShadow.querySelectorAll('input[data-font-mode]').forEach((input) => {
      input.checked = input.value === settings.fontMode;
    });
    const isCustom = settings.fontMode === 'custom';
    const panel = panelShadow.querySelector('[data-yemenyu-font-custom-panel]');
    const toggle = panelShadow.querySelector('[data-yemenyu-font-custom-toggle]');
    const input = panelShadow.querySelector('[data-yemenyu-font-input]');
    const fileRow = panelShadow.querySelector('[data-yemenyu-font-file-current]');
    const fileName = panelShadow.querySelector('[data-yemenyu-font-file-name]');
    if (panel) {
      panel.hidden = !isCustom;
    }
    if (toggle) {
      toggle.classList.toggle('is-open', isCustom);
      toggle.setAttribute('aria-expanded', isCustom ? 'true' : 'false');
    }
    if (fileRow) {
      fileRow.hidden = !settings.fontFile;
    }
    if (fileName) {
      fileName.textContent = settings.fontFile || '';
    }
    if (input) {
      if (forceInput || panelShadow.activeElement !== input) {
        if (input.value !== settings.fontCustom) {
          input.value = settings.fontCustom;
        }
      }
    }
  }

  function syncPanelInputs() {
    if (!panelShadow) {
      return;
    }
    panelShadow.querySelectorAll('input[data-setting]').forEach((input) => {
      const key = input.dataset.setting;
      if (key in DEFAULTS && typeof DEFAULTS[key] === 'boolean') {
        input.checked = settings[key] !== false;
      }
    });
    syncUaControls(false);
    syncAccentControls();
    syncFontControls(false);
    syncDeletedControls();
  }

  function saveSettings(patch) {
    try {
      chrome.storage.sync.set(patch);
    } catch (error) {
    }
  }

  function setSetting(key, value) {
    if (!['antiAnalytics', 'noAds', 'hideSferumFolder', 'snowEffect'].includes(key)) {
      return;
    }
    settings[key] = !!value;
    saveSettings({ [key]: !!value });
    applyAll();
  }

  function clampNumber(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function scheduleAccentSave() {
    if (accentSaveTimer) {
      window.clearTimeout(accentSaveTimer);
    }
    accentSaveTimer = window.setTimeout(() => {
      accentSaveTimer = 0;
      saveSettings({ customAccent: settings.customAccent, accentColor: settings.accentColor });
    }, 140);
  }

  function applyAccentFromHsv() {
    settings.customAccent = true;
    settings.accentColor = hsvToHex(accentHsv.h, accentHsv.s, accentHsv.v);
    applyAll();
    updateAccentPickerVisuals();
    scheduleAccentSave();
  }

  function setAccentColor(value) {
    const color = normalizeHexColor(value);
    if (!color) {
      if (panelShadow) {
        const hexInput = panelShadow.querySelector('[data-yemenyu-accent-hex]');
        if (hexInput) hexInput.value = normalizeAccentColor(settings.accentColor);
      }
      return false;
    }
    settings.customAccent = true;
    settings.accentColor = color;
    const rgb = hexToRgb(color);
    accentHsv = rgbToHsv(rgb.r, rgb.g, rgb.b);
    saveSettings({ customAccent: true, accentColor: color });
    applyAll();
    syncAccentControls(true);
    return true;
  }

  function onCustomAccentToggleChange(event) {
    settings.customAccent = !!event.currentTarget.checked;
    saveSettings({ customAccent: settings.customAccent });
    applyAll();
    updateAccentPickerVisuals();
  }

  function onAccentSwatchClick(event) {
    const value = event.currentTarget && event.currentTarget.dataset ? event.currentTarget.dataset.accentSwatch : '';
    if (value) {
      setAccentColor(value);
    }
  }

  function onAccentHexChange(event) {
    const color = normalizeHexColor(event.currentTarget.value);
    if (!color) {
      event.currentTarget.value = normalizeAccentColor(settings.accentColor);
      return;
    }
    setAccentColor(color);
  }

  function onAccentHexKeydown(event) {
    if (event.key === 'Enter') {
      event.preventDefault();
      event.currentTarget.blur();
    }
  }

  function startAccentDrag(mode, event) {
    if (event.button !== undefined && event.button !== 0) {
      return;
    }
    if (!settings.customAccent) {
      return;
    }
    const target = event.currentTarget;
    event.preventDefault();
    const update = (ev) => {
      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        return;
      }
      const x = clampNumber((ev.clientX - rect.left) / rect.width, 0, 1);
      const y = clampNumber((ev.clientY - rect.top) / rect.height, 0, 1);
      if (mode === 'sat') {
        accentHsv.s = x;
        accentHsv.v = 1 - y;
      } else {
        accentHsv.h = x * 360;
      }
      applyAccentFromHsv();
    };
    update(event);
    const onMove = (ev) => update(ev);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      if (accentSaveTimer) {
        window.clearTimeout(accentSaveTimer);
        accentSaveTimer = 0;
      }
      saveSettings({ customAccent: settings.customAccent, accentColor: settings.accentColor });
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  }

  function onAccentSliderKeydown(mode, event) {
    if (!settings.customAccent) {
      return;
    }
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
      return;
    }
    event.preventDefault();
    const step = event.shiftKey ? 10 : 2;
    if (mode === 'sat') {
      if (event.key === 'ArrowLeft') accentHsv.s = clampNumber(accentHsv.s - step / 100, 0, 1);
      if (event.key === 'ArrowRight') accentHsv.s = clampNumber(accentHsv.s + step / 100, 0, 1);
      if (event.key === 'ArrowUp') accentHsv.v = clampNumber(accentHsv.v + step / 100, 0, 1);
      if (event.key === 'ArrowDown') accentHsv.v = clampNumber(accentHsv.v - step / 100, 0, 1);
    } else {
      const delta = (event.key === 'ArrowLeft' || event.key === 'ArrowDown') ? -step : step;
      accentHsv.h = (accentHsv.h + delta + 360) % 360;
    }
    applyAccentFromHsv();
  }

  function onUaPresetChange(event) {
    const value = event.currentTarget.value;
    if (value !== 'custom' && !USER_AGENT_PRESET_KEYS.includes(value)) {
      return;
    }
    if (value === 'custom') {
      const previousUserAgent = getEffectiveUserAgent();
      settings.userAgentPreset = 'custom';
      settings.userAgentCustom = previousUserAgent;
      saveSettings({ userAgentPreset: 'custom', userAgentCustom: previousUserAgent });
      applyAll();
      syncUaControls(true);
      if (panelShadow) {
        const textarea = panelShadow.querySelector('[data-yemenyu-ua-input]');
        if (textarea) {
          textarea.focus({ preventScroll: true });
        }
      }
      return;
    }
    settings.userAgentPreset = value;
    saveSettings({ userAgentPreset: value });
    applyAll();
    syncUaControls(false);
  }

  function onUaCustomInput() {
    if (!panelShadow) {
      return;
    }
    const textarea = panelShadow.querySelector('[data-yemenyu-ua-input]');
    if (!textarea) {
      return;
    }
    let value = textarea.value;
    if (value.length > USER_AGENT_MAX_LENGTH) {
      value = value.slice(0, USER_AGENT_MAX_LENGTH);
      textarea.value = value;
    }
    updateUaCounter(value.length);
    const trimmed = value.trim();
    if (!trimmed) {
      return;
    }
    settings.userAgentPreset = 'custom';
    settings.userAgentCustom = value;
    syncUaRadios('custom');
    updateUaNote();
    saveSettings({ userAgentPreset: 'custom', userAgentCustom: value });
    applyAll();
  }

  function onUaCustomBlur() {
    if (!panelShadow) {
      return;
    }
    const textarea = panelShadow.querySelector('[data-yemenyu-ua-input]');
    if (!textarea) {
      return;
    }
    if (textarea.value.trim()) {
      return;
    }
    if (settings.userAgentPreset !== 'custom') {
      return;
    }
    const fallback = USER_AGENT_DEFAULT_PRESET;
    settings.userAgentPreset = fallback;
    settings.userAgentCustom = '';
    textarea.value = '';
    updateUaCounter(0);
    syncUaRadios(fallback);
    updateUaNote();
    saveSettings({ userAgentPreset: fallback, userAgentCustom: '' });
    applyAll();
    syncUaControls(true);
  }

  function onFontModeChange(event) {
    const value = event.currentTarget.value;
    if (!FONT_MODES.includes(value)) {
      return;
    }
    settings.fontMode = value;
    saveSettings({ fontMode: value });
    applyAll();
    syncCustomFontWithSettings();
    syncFontControls(false);
  }

  function onFontCustomToggle() {
    if (!panelShadow) {
      return;
    }
    settings.fontMode = 'custom';
    saveSettings({ fontMode: 'custom' });
    applyAll();
    syncCustomFontWithSettings();
    syncFontControls(false);
    const input = panelShadow.querySelector('[data-yemenyu-font-input]');
    if (input) {
      input.focus({ preventScroll: true });
    }
  }

  function onFontCustomInput(event) {
    if (!panelShadow) {
      return;
    }
    const input = event.currentTarget;
    let value = input.value;
    if (value.length > FONT_CUSTOM_MAX_LENGTH) {
      value = value.slice(0, FONT_CUSTOM_MAX_LENGTH);
      input.value = value;
    }
    if (settings.fontFile) {
      detachCustomFont();
      deleteStoredFont();
      customFontLoadError = '';
      settings.fontFile = '';
      setFontFileStatus('', false);
    }
    settings.fontMode = 'custom';
    settings.fontCustom = value;
    syncFontControls(false);
    applyAll();
    if (fontSaveTimer) {
      window.clearTimeout(fontSaveTimer);
    }
    fontSaveTimer = window.setTimeout(() => {
      fontSaveTimer = 0;
      saveSettings({ fontMode: 'custom', fontCustom: settings.fontCustom, fontFile: '' });
    }, 220);
  }

  function currentManifestVersion() {
    try {
      return chrome.runtime.getManifest().version;
    } catch (error) {
      return '';
    }
  }

  function updateResultToast(state) {
    if (!state) {
      showToast('Не удалось проверить обновления');
      return;
    }
    if (state.ok === false) {
      showToast('Не удалось проверить обновления');
    } else if (state.noReleases) {
      showToast('Релизов пока нет');
    } else if (state.newer && state.latestVersion) {
      showToast(`Доступно обновление v${state.latestVersion}`);
    } else if (state.latestVersion) {
      showToast('Установлена последняя версия');
    }
  }

  function renderUpdateUi() {
    if (!panelShadow) {
      return;
    }
    const banner = panelShadow.querySelector('[data-yemenyu-update-banner]');
    if (banner) {
      const hasUpdate = !!(updateState && updateState.ok && updateState.newer && updateState.latestVersion);
      banner.hidden = !hasUpdate;
      if (hasUpdate) {
        const version = banner.querySelector('[data-yemenyu-update-version]');
        const current = banner.querySelector('[data-yemenyu-update-current]');
        const notes = banner.querySelector('[data-yemenyu-update-notes]');
        const install = banner.querySelector('[data-yemenyu-update-install]');
        if (version) {
          version.textContent = `v${updateState.latestVersion}`;
        }
        if (current) {
          current.textContent = `v${updateState.currentVersion || currentManifestVersion()}`;
        }
        if (notes) {
          notes.hidden = !updateState.htmlUrl;
        }
        if (install) {
          install.textContent = updateState.runtimeUpdate || updateState.assetUrl ? 'Обновить' : 'Открыть релиз';
        }
      }
    }
  }

  function requestUpdateState(force) {
    if (updateChecking) {
      return;
    }
    updateChecking = true;
    const button = panelShadow ? panelShadow.querySelector('[data-yemenyu-update-check]') : null;
    if (button) {
      button.disabled = true;
    }
    const handleResult = (state) => {
      updateState = state;
      renderUpdateUi();
      if (force) {
        updateResultToast(state);
      }
    };
    try {
      chrome.runtime.sendMessage(
        { type: force ? 'yemax:check-updates' : 'yemax:get-update-state' },
        (response) => {
          updateChecking = false;
          if (button) {
            button.disabled = false;
          }
          if (chrome.runtime.lastError || !response) {
            handleResult({ ok: false, error: 'runtime', currentVersion: currentManifestVersion() });
          } else {
            handleResult(response);
          }
        }
      );
    } catch (error) {
      updateChecking = false;
      if (button) {
        button.disabled = false;
      }
      handleResult({ ok: false, error: String(error), currentVersion: currentManifestVersion() });
    }
  }

  function loadUpdateState() {
    try {
      chrome.storage.local.get(UPDATE_STORAGE_KEY, (result) => {
        if (result && result[UPDATE_STORAGE_KEY]) {
          updateState = result[UPDATE_STORAGE_KEY];
          renderUpdateUi();
        }
        if (panelShadow) {
          requestUpdateState(false);
        }
      });
    } catch (error) {
      if (panelShadow) {
        requestUpdateState(false);
      }
    }
  }

  function openExternal(url) {
    try {
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (opened) {
        opened.opener = null;
      }
    } catch (error) {
    }
  }

  function onUpdateInstallClick() {
    if (!updateState) {
      return;
    }
    if (updateState.runtimeUpdate) {
      try {
        chrome.runtime.sendMessage({ type: 'yemax:apply-update' }, () => {
          window.setTimeout(() => {
            try {
              window.location.reload();
            } catch (error) {
            }
          }, 800);
        });
      } catch (error) {
        try {
          window.location.reload();
        } catch (reloadError) {
        }
      }
      return;
    }
    const url = updateState.assetUrl || updateState.htmlUrl || GITHUB_RELEASES_URL;
    openExternal(url);
  }

  function onUpdateNotesClick() {
    if (!updateState) {
      return;
    }
    openExternal(updateState.htmlUrl || GITHUB_RELEASES_URL);
  }

  function getUserIdSync() {
    try {
      const raw = localStorage.getItem('__oneme_auth');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.viewerId !== undefined && parsed.viewerId !== null) {
          return String(parsed.viewerId);
        }
      }
    } catch (error) {
    }
    try {
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (!key || !/auth/i.test(key)) {
          continue;
        }
        const raw = localStorage.getItem(key) || '';
        try {
          const parsed = JSON.parse(raw);
          if (parsed && parsed.viewerId !== undefined && parsed.viewerId !== null) {
            return String(parsed.viewerId);
          }
        } catch (error) {
        }
      }
    } catch (error) {
    }
    return '';
  }

  async function getOwnUserId() {
    const fromStorage = getUserIdSync();
    if (fromStorage) {
      return fromStorage;
    }
    try {
      const databases = await indexedDB.databases();
      for (const database of databases || []) {
        const match = /^max-db-\d+-(\d+)$/.exec(database && database.name ? database.name : '');
        if (match) {
          return match[1];
        }
      }
    } catch (error) {
    }
    return '';
  }

  async function copyTextToClipboard(text) {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
    }
    try {
      const helper = document.createElement('textarea');
      helper.value = text;
      helper.setAttribute('readonly', '');
      helper.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0;';
      document.body.appendChild(helper);
      helper.select();
      const ok = document.execCommand('copy');
      helper.remove();
      return ok;
    } catch (error) {
      return false;
    }
  }

  function setSupportCopyLabel(text) {
    if (!panelShadow) {
      return;
    }
    const label = panelShadow.querySelector('[data-yemenyu-support-copy-label]');
    if (label) {
      label.textContent = text;
    }
  }

  function setSupportStatus(text, isError) {
    if (!panelShadow) {
      return;
    }
    const status = panelShadow.querySelector('[data-yemenyu-support-status]');
    if (!status) {
      return;
    }
    status.textContent = text || '';
    status.classList.toggle('support-status--error', !!isError);
    if (supportStatusTimer) {
      window.clearTimeout(supportStatusTimer);
      supportStatusTimer = 0;
    }
    if (text) {
      supportStatusTimer = window.setTimeout(() => {
        supportStatusTimer = 0;
        if (panelShadow) {
          const current = panelShadow.querySelector('[data-yemenyu-support-status]');
          if (current) {
            current.textContent = '';
          }
        }
      }, 3000);
    }
  }

  async function prepareSupportSheet() {
    if (!panelShadow) {
      return;
    }
    supportUserId = await getOwnUserId();
    const idElement = panelShadow.querySelector('[data-yemenyu-support-id]');
    const copyButton = panelShadow.querySelector('[data-yemenyu-support-copy]');
    if (idElement) {
      idElement.textContent = supportUserId ? `Ваш ID: ${supportUserId}` : 'ID не найден — откройте профиль MAX';
    }
    if (copyButton) {
      copyButton.dataset.userId = supportUserId;
      copyButton.title = supportUserId ? `Скопировать ID ${supportUserId}` : 'ID не найден';
    }
  }

  function openSupportSheet() {
    if (!panelShadow) {
      return;
    }
    const overlay = panelShadow.querySelector('[data-yemenyu-support]');
    if (!overlay) {
      return;
    }
    supportReturnFocus = panelShadow.activeElement;
    overlay.hidden = false;
    setSupportStatus('');
    setSupportCopyLabel('Скопировать мой ID');
    prepareSupportSheet();
    const copyButton = panelShadow.querySelector('[data-yemenyu-support-copy]');
    if (copyButton) {
      copyButton.focus({ preventScroll: true });
    }
  }

  function closeSupportSheet() {
    if (!panelShadow) {
      return;
    }
    const overlay = panelShadow.querySelector('[data-yemenyu-support]');
    if (!overlay || overlay.hidden) {
      return;
    }
    overlay.hidden = true;
    setSupportStatus('');
    if (supportCopyTimer) {
      window.clearTimeout(supportCopyTimer);
      supportCopyTimer = 0;
    }
    setSupportCopyLabel('Скопировать мой ID');
    if (supportReturnFocus && supportReturnFocus.isConnected) {
      supportReturnFocus.focus({ preventScroll: true });
    }
    supportReturnFocus = null;
  }

  async function onSupportCopyClick() {
    const id = supportUserId || await getOwnUserId();
    if (!id) {
      setSupportStatus('ID не найден — откройте профиль MAX', true);
      setSupportCopyLabel('ID не найден');
      return;
    }
    supportUserId = id;
    const ok = await copyTextToClipboard(id);
    if (ok) {
      setSupportCopyLabel('ID скопирован');
      setSupportStatus(`ID ${id} скопирован`);
      if (supportCopyTimer) {
        window.clearTimeout(supportCopyTimer);
      }
      supportCopyTimer = window.setTimeout(() => {
        supportCopyTimer = 0;
        if (panelShadow) {
          setSupportCopyLabel('Скопировать мой ID');
        }
      }, 2400);
    } else {
      setSupportStatus('Не удалось скопировать ID', true);
    }
  }

  function escapeAttr(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function ensureToastHost() {
    if (toastHost && toastHost.isConnected) {
      return;
    }
    toastHost = document.createElement('div');
    toastHost.id = TOAST_ID;
    toastHost.style.cssText = 'all: initial; position: fixed; left: 20px; bottom: 20px; z-index: 2147483646; pointer-events: none;';
    toastShadow = toastHost.attachShadow({ mode: 'open' });
    toastShadow.innerHTML = `<style>
      :host { all: initial; }
      .toast {
        display: flex;
        align-items: center;
        gap: 12px;
        max-width: min(430px, calc(100vw - 40px));
        padding: 12px 18px 12px 12px;
        border-radius: 16px;
        background: #303136;
        border: 1px solid rgba(255, 255, 255, 0.07);
        color: #ffffff;
        font-family: -apple-system, BlinkMacSystemFont, Roboto, system-ui, Avenir, Helvetica, Arial, sans-serif;
        font-size: 15px;
        line-height: 20px;
        font-weight: 400;
        box-shadow: 0 12px 34px rgba(0, 0, 0, 0.48);
        opacity: 0;
        transform: translateY(12px);
        transition: opacity 0.2s ease, transform 0.2s ease;
        pointer-events: none;
      }
      .toast.is-visible {
        opacity: 1;
        transform: translateY(0);
      }
      .toast-icon {
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        display: flex;
      }
      .toast-icon svg {
        display: block;
        width: 24px;
        height: 24px;
      }
      .toast-text {
        min-width: 0;
      }
    </style><div class="toast" role="status" aria-live="polite"><span class="toast-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="11" fill="#ffffff"/><path d="M7 12.4l3.2 3.2L17 8.8" fill="none" stroke="#303136" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="toast-text"></span></div>`;
    (document.body || document.documentElement).appendChild(toastHost);
  }

  function showToast(text, duration) {
    if (!text) {
      return;
    }
    ensureToastHost();
    const toast = toastShadow.querySelector('.toast');
    const textEl = toastShadow.querySelector('.toast-text');
    if (!toast || !textEl) {
      return;
    }
    textEl.textContent = text;
    toast.classList.add('is-visible');
    if (toastTimer) {
      window.clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      toastTimer = 0;
      toast.classList.remove('is-visible');
    }, typeof duration === 'number' ? duration : 3800);
  }

  function normalizeLabel(value) {
    return String(value == null ? '' : value)
      .replace(/\u00a0/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeKey(value) {
    return normalizeLabel(value).toLowerCase().replace(/:$/, '').trim();
  }

  function extractAvatarToken(url) {
    try {
      const parsed = new URL(String(url || ''), location.href);
      if (!/(^|\.)i\.oneme\.ru$/i.test(parsed.hostname)) {
        return '';
      }
      return parsed.searchParams.get('r') || '';
    } catch (error) {
      return '';
    }
  }

  function openBadgeDatabase() {
    return new Promise((resolve) => {
      try {
        if (!window.indexedDB || typeof indexedDB.databases !== 'function') {
          resolve(null);
          return;
        }
        indexedDB.databases()
          .then((databases) => {
            const name = (databases || []).map((item) => item && item.name).find((item) => /^max-db-\d+-\d+$/.test(item || ''));
            if (!name) {
              resolve(null);
              return;
            }
            const request = indexedDB.open(name);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => resolve(null);
          })
          .catch(() => resolve(null));
      } catch (error) {
        resolve(null);
      }
    });
  }

  function readStore(db, storeName) {
    return new Promise((resolve) => {
      try {
        if (!db.objectStoreNames.contains(storeName)) {
          resolve([]);
          return;
        }
        const tx = db.transaction(storeName, 'readonly');
        const request = tx.objectStore(storeName).getAll();
        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => resolve([]);
      } catch (error) {
        resolve([]);
      }
    });
  }

  function buildProfileDisplayName(names) {
    const list = Array.isArray(names) ? names : [];
    let fallback = '';
    for (const item of list) {
      if (!item || typeof item !== 'object') {
        continue;
      }
      const full = [item.firstName, item.lastName].filter(Boolean).join(' ').trim();
      const name = normalizeLabel(item.name);
      if (full && item.firstName && item.lastName) {
        return full;
      }
      if (!fallback) {
        fallback = full || name;
      }
    }
    return fallback;
  }

  async function loadBadgeDirectory() {
    if (badgeDirectoryLoading) {
      return;
    }
    badgeDirectoryLoading = true;
    try {
      const db = await openBadgeDatabase();
      if (!db) {
        return;
      }
      const [contactRows, viewerRows] = await Promise.all([
        readStore(db, 'contacts'),
        readStore(db, 'viewer')
      ]);
      try {
        db.close();
      } catch (error) {
      }
      const models = new Map();
      for (const row of contactRows) {
        const model = row && row.model ? row.model : row;
        if (model && model.id !== undefined && model.id !== null) {
          models.set(String(model.id), model);
        }
      }
      for (const row of viewerRows) {
        const contact = row && row.model && row.model.contact;
        if (contact && contact.id !== undefined && contact.id !== null) {
          models.set(String(contact.id), contact);
        }
      }
      const profiles = new Map();
      const images = new Map();
      const aliases = new Map();
      for (const [id, model] of models.entries()) {
        const displayName = buildProfileDisplayName(model.names);
        const nameSet = new Set();
        const names = Array.isArray(model.names) ? model.names : [];
        for (const item of names) {
          if (!item || typeof item !== 'object') {
            continue;
          }
          const full = [item.firstName, item.lastName].filter(Boolean).join(' ');
          [full, item.name, item.firstName].forEach((alias) => {
            const key = normalizeKey(alias);
            if (key) {
              nameSet.add(key);
            }
          });
        }
        profiles.set(id, { displayName: displayName || 'Пользователь', aliases: nameSet });
        for (const url of [model.baseUrl, model.baseRawUrl]) {
          const token = extractAvatarToken(url);
          if (token) {
            images.set(token, id);
          }
        }
        for (const key of nameSet) {
          if (!aliases.has(key)) {
            aliases.set(key, new Set());
          }
          aliases.get(key).add(id);
        }
      }
      badgeDirectory = profiles;
      badgeImageDirectory = images;
      badgeAliasDirectory = new Map();
      badgeAliasesDetailed = aliases;
      for (const [key, ids] of aliases.entries()) {
        if (ids.size === 1) {
          badgeAliasDirectory.set(key, [...ids][0]);
        }
      }
      badgeDirectoryLoaded = true;
    } finally {
      badgeDirectoryLoading = false;
    }
  }

  function findUserIdNear(element) {
    if (!element) {
      return '';
    }
    if (element.id === PANEL_ID || element.id === TOAST_ID) {
      return '';
    }
    if (element.closest && (element.closest(`#${PANEL_ID}`) || element.closest(`#${TOAST_ID}`))) {
      return '';
    }
    let node = element;
    for (let depth = 0; node && depth < 7; depth++, node = node.parentElement) {
      if (node.id === PANEL_ID || node.id === TOAST_ID) {
        return '';
      }
      const images = node.querySelectorAll ? node.querySelectorAll('img.avatarImage, img[src*="i.oneme.ru/i?"]') : [];
      if (images.length > 0) {
        const ids = [];
        for (const image of images) {
          const id = badgeImageDirectory.get(extractAvatarToken(image.currentSrc || image.src));
          if (!id) {
            return '';
          }
          ids.push(id);
        }
        if (ids.length === images.length && new Set(ids).size === 1) {
          return ids[0];
        }
        return '';
      }
      if (node.getAttribute && node.getAttribute('data-yemax-badge-user')) {
        return '';
      }
    }
    const key = normalizeKey(element.textContent);
    if (key && badgeAliasDirectory.has(key)) {
      return badgeAliasDirectory.get(key);
    }
    return '';
  }

  function createUserBadge(userId, component, displayName) {
    const badge = document.createElement('span');
    badge.className = 'yemax-user-badge';
    badge.dataset.yemaxBadgeUser = userId;
    badge.dataset.yemaxBadgeComponent = component;
    badge.dataset.yemaxBadgeName = displayName;
    const explanation = `${displayName} поддержал(а) разработку ${component} и получил(а) уникальный значок.`;
    badge.setAttribute('role', 'button');
    badge.setAttribute('tabindex', '0');
    badge.setAttribute('title', explanation);
    badge.setAttribute('aria-label', explanation);
    const img = document.createElement('img');
    img.className = 'yemax-supporter yemax-supporter--badge';
    img.src = SUPPORTER_IMAGE_URL;
    img.alt = '';
    img.draggable = false;
    badge.appendChild(img);
    return badge;
  }

  function insertBadgeInName(nameEl, badge) {
    const textEl = nameEl.querySelector(':scope > .text') || nameEl.querySelector('.text');
    if (textEl && textEl.parentElement === nameEl) {
      textEl.insertAdjacentElement('afterend', badge);
    } else {
      nameEl.appendChild(badge);
    }
  }

  function annotateNameElement(nameEl) {
    if (!nameEl || nameEl.closest(`#${PANEL_ID}`) || nameEl.closest(`#${TOAST_ID}`)) {
      return;
    }
    if (nameEl.querySelector('.name')) {
      nameEl.querySelectorAll(':scope > .yemax-user-badge').forEach((node) => node.remove());
      return;
    }
    if (nameEl.querySelector('.yemax-user-badge')) {
      return;
    }
    if (!normalizeLabel(nameEl.textContent)) {
      return;
    }
    const userId = findUserIdNear(nameEl);
    if (!userId || !badges[userId]) {
      return;
    }
    const profile = badgeDirectory.get(userId);
    if (!profile) {
      return;
    }
    const badge = createUserBadge(userId, badges[userId], profile.displayName);
    const fontSize = Number.parseFloat(window.getComputedStyle(nameEl).fontSize) || 0;
    if (nameEl.closest('header .titleWrapper') || fontSize >= 19) {
      badge.classList.add('yemax-user-badge--profile');
    }
    insertBadgeInName(nameEl, badge);
  }

  function annotateProfileNameElement(el) {
    if (!el || el.closest(`#${PANEL_ID}`) || el.closest(`#${TOAST_ID}`)) {
      return;
    }
    if (el.querySelector('.yemax-user-badge')) {
      return;
    }
    if (!normalizeLabel(el.textContent)) {
      return;
    }
    const userId = findUserIdNear(el);
    if (!userId || !badges[userId]) {
      return;
    }
    const profile = badgeDirectory.get(userId);
    if (!profile) {
      return;
    }
    el.appendChild(createUserBadge(userId, badges[userId], profile.displayName));
  }

  function annotateAuthorElement(authorEl) {
    if (!authorEl || authorEl.closest(`#${PANEL_ID}`) || authorEl.closest(`#${TOAST_ID}`)) {
      return;
    }
    if (authorEl.querySelector('.yemax-user-badge') || authorEl.querySelector('.name')) {
      return;
    }
    if (!normalizeLabel(authorEl.textContent)) {
      return;
    }
    const userId = findUserIdNear(authorEl);
    if (!userId || !badges[userId]) {
      return;
    }
    const profile = badgeDirectory.get(userId);
    if (!profile) {
      return;
    }
    authorEl.appendChild(createUserBadge(userId, badges[userId], profile.displayName));
  }

  function annotateBadges() {
    if (!badgeDirectoryLoaded || !Object.keys(badges).length) {
      return;
    }
    document.querySelectorAll('.name').forEach(annotateNameElement);
    document.querySelectorAll('span.author').forEach(annotateAuthorElement);
    document.querySelectorAll('.settingsTab .cell--highlighted .body-strong, .cell--highlighted .content .body-strong').forEach(annotateProfileNameElement);
  }

  function scheduleBadgeAnnotation() {
    if (badgeAnnotateTimer) {
      return;
    }
    badgeAnnotateTimer = window.setTimeout(() => {
      badgeAnnotateTimer = 0;
      annotateBadges();
    }, 90);
  }

  function requestBadges(force) {
    try {
      chrome.runtime.sendMessage({ type: 'yemax:get-badges', force: !!force }, (response) => {
        if (chrome.runtime.lastError || !response) {
          return;
        }
        if (response.badges && typeof response.badges === 'object') {
          badges = response.badges;
          annotateBadges();
        }
      });
    } catch (error) {
    }
  }

  function showBadgeExplanation(badgeEl) {
    if (!badgeEl) {
      return;
    }
    const name = badgeEl.dataset.yemaxBadgeName || 'Пользователь';
    const component = badgeEl.dataset.yemaxBadgeComponent || '';
    showToast(`${name} поддержал(а) разработку ${component} и получил(а) уникальный значок.`);
  }

  function findPageBadge(target) {
    if (!(target instanceof Element)) {
      return null;
    }
    return target.closest('.yemax-user-badge');
  }

  function onPageBadgeClick(event) {
    const badge = findPageBadge(event.target);
    if (!badge) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    showBadgeExplanation(badge);
  }

  function onPageBadgeKeydown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return;
    }
    const badge = findPageBadge(event.target);
    if (!badge) {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    event.stopImmediatePropagation();
    showBadgeExplanation(badge);
  }

  function startBadgeSystem() {
    if (globalThis.__YEMAX_BADGES_STARTED__) {
      return;
    }
    globalThis.__YEMAX_BADGES_STARTED__ = true;
    loadBadgeDirectory().then(() => {
      annotateBadges();
    });
    requestBadges(false);
    if (!badgeObserver && document.documentElement) {
      badgeObserver = new MutationObserver(scheduleBadgeAnnotation);
      badgeObserver.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
    }
    document.addEventListener('click', onPageBadgeClick, true);
    document.addEventListener('keydown', onPageBadgeKeydown, true);
    badgeDirectoryTimer = window.setInterval(() => {
      if (document.hidden) {
        return;
      }
      loadBadgeDirectory().then(() => annotateBadges());
    }, 4000);
    badgeRefreshTimer = window.setInterval(() => {
      requestBadges(false);
    }, BADGES_TTL_MS);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        requestBadges(false);
      }
    });
  }

  function getCurrentChatKey() {
    try {
      return location.pathname.replace(/^\/+|\/+$/g, '');
    } catch (error) {
      return '';
    }
  }

  function openDeletedDatabase() {
    return new Promise((resolve, reject) => {
      try {
        if (!window.indexedDB) {
          reject(new Error('IndexedDB unavailable'));
          return;
        }
        const request = indexedDB.open(DELETED_MESSAGE_DB_NAME, 1);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(DELETED_MESSAGE_STORE)) {
            db.createObjectStore(DELETED_MESSAGE_STORE, { keyPath: 'id' });
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error || new Error('IndexedDB open failed'));
      } catch (error) {
        reject(error);
      }
    });
  }

  async function readAllDeletedRecords() {
    const db = await openDeletedDatabase();
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DELETED_MESSAGE_STORE, 'readonly');
        const request = tx.objectStore(DELETED_MESSAGE_STORE).getAll();
        request.onsuccess = () => {
          db.close();
          resolve(Array.isArray(request.result) ? request.result : []);
        };
        request.onerror = () => {
          db.close();
          resolve([]);
        };
      } catch (error) {
        try { db.close(); } catch (closeError) {}
        resolve([]);
      }
    });
  }

  async function readDeletedMessagesForChat(chatKey) {
    const all = await readAllDeletedRecords();
    return all
      .filter((record) => record && record.chatKey === chatKey)
      .sort((a, b) => (a.deletedAt || 0) - (b.deletedAt || 0));
  }

  async function writeDeletedMessageRecord(record) {
    if (!record || !record.id) {
      return;
    }
    const db = await openDeletedDatabase();
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(DELETED_MESSAGE_STORE, 'readwrite');
        tx.objectStore(DELETED_MESSAGE_STORE).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
        tx.onabort = () => resolve();
      } catch (error) {
        resolve();
      }
    });
    try {
      const all = await readAllDeletedRecords();
      if (all.length > DELETED_MESSAGE_MAX_RECORDS) {
        const sorted = all.slice().sort((a, b) => (a.deletedAt || 0) - (b.deletedAt || 0));
        const removeCount = sorted.length - DELETED_MESSAGE_MAX_RECORDS;
        const tx = db.transaction(DELETED_MESSAGE_STORE, 'readwrite');
        const store = tx.objectStore(DELETED_MESSAGE_STORE);
        for (let i = 0; i < removeCount; i++) {
          if (sorted[i] && sorted[i].id) {
            store.delete(sorted[i].id);
          }
        }
      }
    } catch (error) {
    } finally {
      try { db.close(); } catch (closeError) {}
    }
  }

  async function clearDeletedStore() {
    const db = await openDeletedDatabase();
    await new Promise((resolve) => {
      try {
        const tx = db.transaction(DELETED_MESSAGE_STORE, 'readwrite');
        tx.objectStore(DELETED_MESSAGE_STORE).clear();
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
        tx.onabort = () => resolve();
      } catch (error) {
        resolve();
      }
    });
    try { db.close(); } catch (closeError) {}
  }

  async function countDeletedStore() {
    const db = await openDeletedDatabase();
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(DELETED_MESSAGE_STORE, 'readonly');
        const request = tx.objectStore(DELETED_MESSAGE_STORE).count();
        request.onsuccess = () => {
          db.close();
          resolve(Number(request.result) || 0);
        };
        request.onerror = () => {
          db.close();
          resolve(0);
        };
      } catch (error) {
        try { db.close(); } catch (closeError) {}
        resolve(0);
      }
    });
  }

  function makeDeletedMark() {
    const mark = document.createElement('span');
    mark.className = 'yemax-deleted-mark';
    mark.setAttribute('role', 'img');
    mark.setAttribute('aria-label', 'Сообщение удалено');
    mark.title = 'Сообщение удалено';
    mark.innerHTML = DELETED_TRASH_SVG;
    return mark;
  }

  function attachDeletedMark(wrapper) {
    if (!wrapper || wrapper.querySelector('.yemax-deleted-mark')) {
      return;
    }
    const mark = makeDeletedMark();
    let meta = wrapper.querySelector('.meta.meta--text[data-message-double-click-ignore], [data-message-double-click-ignore].meta.meta--text');
    if (!meta) {
      meta = wrapper.querySelector('.meta.meta--text');
    }
    if (!meta) {
      meta = wrapper.querySelector('.meta [data-message-double-click-ignore], [data-message-double-click-ignore].meta');
    }
    if (!meta) {
      meta = [...wrapper.querySelectorAll('[data-message-double-click-ignore]')].find((element) => {
        const text = normalizeLabel(element.textContent);
        return /^\d{1,2}:\d{2}/.test(text) || !!element.querySelector('.indicators');
      }) || null;
    }
    if (!meta) {
      const fallback = wrapper.querySelector('.bubbleContent');
      if (fallback) {
        fallback.appendChild(mark);
      }
      return;
    }
    const timeText = meta.querySelector('.text');
    if (timeText && timeText.parentElement === meta) {
      meta.insertBefore(mark, timeText);
    } else {
      meta.insertBefore(mark, meta.firstChild);
    }
    [...wrapper.querySelectorAll('[style*="--metaWidth"]')].forEach((element) => {
      if (element.dataset.yemaxMetaWidthAdjusted === '1') {
        return;
      }
      const current = Number.parseFloat(element.style.getPropertyValue('--metaWidth'));
      if (Number.isFinite(current)) {
        element.style.setProperty('--metaWidth', `${Math.ceil(current + DELETED_MARK_EXTRA_META_WIDTH)}px`);
        element.dataset.yemaxMetaWidthAdjusted = '1';
      }
    });
  }

  function stripDeletedItemExtras(item) {
    if (!item) {
      return item;
    }
    item.querySelectorAll('.yemax-deleted-mark').forEach((element) => element.remove());
    const messageBlock = [...item.children].find((child) => {
      if (!(child instanceof Element)) {
        return false;
      }
      if (child.classList.contains('capsuleSeparator') || child.classList.contains('systemCapsule')) {
        return false;
      }
      return child.matches('.block[role="listitem"], [role="listitem"]') || !!child.querySelector('.messageWrapper');
    });
    if (messageBlock && item.children.length > 1) {
      [...item.children].forEach((child) => {
        if (child !== messageBlock) {
          child.remove();
        }
      });
    }
    item.querySelectorAll('.capsuleSeparator, .systemCapsule').forEach((element) => element.remove());
    return item;
  }

  function decorateDeletedItem(item, record) {
    stripDeletedItemExtras(item);
    item.setAttribute('data-yemax-deleted', '1');
    item.setAttribute('data-yemax-deleted-id', record.id || '');
    item.setAttribute('data-yemax-deleted-chat', record.chatKey || '');
    if (record.originalIndex !== null && record.originalIndex !== undefined) {
      item.setAttribute('data-yemax-deleted-index', String(record.originalIndex));
    }
    item.removeAttribute('style');
    item.removeAttribute('data-index');
    item.classList.add('yemax-deleted-item');
    const wrapper = item.querySelector('.messageWrapper');
    attachDeletedMark(wrapper);
    return item;
  }

  function getItemMessageSignature(item) {
    if (!item) {
      return '';
    }
    const wrapper = item.querySelector('.messageWrapper') || item;
    return normalizeLabel(wrapper.textContent).slice(0, 160);
  }

  function parseMessageClock(text) {
    const match = /(\d{1,2}):(\d{2})/.exec(normalizeLabel(text));
    if (!match) {
      return null;
    }
    const hours = Number.parseInt(match[1], 10);
    const minutes = Number.parseInt(match[2], 10);
    if (hours > 23 || minutes > 59) {
      return null;
    }
    return {
      hours,
      minutes,
      minutesOfDay: hours * 60 + minutes,
      label: `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
    };
  }

  function getItemMessageClock(item) {
    if (!item) {
      return null;
    }
    const metaTime = item.querySelector('.meta.meta--text .text') || item.querySelector('.meta .text');
    return metaTime ? parseMessageClock(metaTime.textContent) : null;
  }

  function getRecordMessageClock(record) {
    if (record && record.messageTime) {
      const clock = parseMessageClock(record.messageTime);
      if (clock) {
        return clock;
      }
    }
    if (!record || !record.html) {
      return null;
    }
    try {
      const template = document.createElement('template');
      template.innerHTML = record.html.trim();
      const metaTime = template.content.querySelector('.meta.meta--text .text') || template.content.querySelector('.meta .text');
      return metaTime ? parseMessageClock(metaTime.textContent) : null;
    } catch (error) {
      return null;
    }
  }

  function startOfLocalDay(timestamp) {
    const date = new Date(timestamp);
    return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  }

  function parseDateLabelToDayStart(label, nowMs) {
    const text = normalizeLabel(label).toLowerCase().replace(/ё/g, 'е');
    if (!text) {
      return null;
    }
    const todayStart = startOfLocalDay(nowMs);
    if (text.includes('сегодня')) {
      return todayStart;
    }
    if (text.includes('вчера')) {
      return todayStart - 86400000;
    }
    if (text.includes('позавчера')) {
      return todayStart - 2 * 86400000;
    }
    const match = /(\d{1,2})\s+([а-яa-z]+)(?:\s+(\d{4}))?/.exec(text);
    if (!match) {
      return null;
    }
    const day = Number.parseInt(match[1], 10);
    const monthKey = match[2].slice(0, 3);
    const month = RU_MONTH_INDEX[monthKey];
    if (month === undefined || day < 1 || day > 31) {
      return null;
    }
    const now = new Date(nowMs);
    const year = match[3] ? Number.parseInt(match[3], 10) : now.getFullYear();
    let result = new Date(year, month, day).getTime();
    if (!match[3] && result > todayStart + 86400000) {
      result = new Date(year - 1, month, day).getTime();
    }
    return result;
  }

  function getItemDateLabel(item) {
    if (!item) {
      return '';
    }
    const capsule = item.querySelector('.capsuleSeparator .systemCapsule, .capsuleSeparator, .systemCapsule');
    return capsule ? normalizeLabel(capsule.textContent) : '';
  }

  function getLiveItemTimestamps(liveItems, nowMs) {
    let currentDayStart = null;
    const result = [];
    for (const item of liveItems) {
      const label = getItemDateLabel(item);
      if (label) {
        const parsedDay = parseDateLabelToDayStart(label, nowMs);
        if (parsedDay !== null) {
          currentDayStart = parsedDay;
        }
      }
      const clock = getItemMessageClock(item);
      if (!clock) {
        continue;
      }
      const dayStart = currentDayStart !== null ? currentDayStart : startOfLocalDay(nowMs);
      let timestamp = dayStart + clock.minutesOfDay * 60000;
      if (!label && currentDayStart === null && timestamp > nowMs + 5 * 60000) {
        timestamp -= 86400000;
      }
      result.push({ item, timestamp, clock });
    }
    return result;
  }

  function getRecordMessageTimestamp(record, clock, nowMs) {
    const baseMs = Number.isFinite(record.deletedAt) ? record.deletedAt : nowMs;
    const base = new Date(baseMs);
    const dayStart = new Date(base.getFullYear(), base.getMonth(), base.getDate()).getTime();
    let timestamp = dayStart + clock.minutesOfDay * 60000;
    if (timestamp > baseMs + 5 * 60000) {
      timestamp -= 86400000;
    }
    return timestamp;
  }

  function findClosestNonGhostItem(item, direction) {
    let node = direction === 'prev' ? item.previousElementSibling : item.nextElementSibling;
    while (node) {
      if (node.classList && node.classList.contains('item') && !node.hasAttribute('data-yemax-deleted')) {
        return node;
      }
      node = direction === 'prev' ? node.previousElementSibling : node.nextElementSibling;
    }
    return null;
  }

  function getDirectItems(content) {
    return [...content.children].filter((element) => element.classList && element.classList.contains('item'));
  }

  function findAdjacentItem(startNode, direction) {
    let node = startNode;
    while (node) {
      if (node.nodeType === 1 && node.classList && node.classList.contains('item') && !node.hasAttribute('data-yemax-deleted')) {
        return node;
      }
      node = direction === 'prev' ? node.previousSibling : node.nextSibling;
    }
    return null;
  }

  function findDeletedInsertTarget(content, record, ghost) {
    const allItems = getDirectItems(content);
    const liveItems = allItems.filter((item) => !item.hasAttribute('data-yemax-deleted'));
    const matchByText = (text) => {
      const needle = normalizeLabel(text || '');
      if (!needle) {
        return null;
      }
      const matches = allItems.filter((item) => item !== ghost && getItemMessageSignature(item) === needle);
      if (!matches.length) {
        return null;
      }
      if (matches.length === 1) {
        return matches[0];
      }
      const originalIndex = Number.isFinite(record.originalIndex) ? record.originalIndex : NaN;
      if (Number.isFinite(originalIndex)) {
        return matches.reduce((best, item) => {
          const index = Number.parseInt(item.getAttribute('data-index'), 10);
          const bestIndex = Number.parseInt(best.getAttribute('data-index'), 10);
          if (!Number.isFinite(index)) {
            return best;
          }
          if (!Number.isFinite(bestIndex)) {
            return item;
          }
          return Math.abs(index - originalIndex) < Math.abs(bestIndex - originalIndex) ? item : best;
        }, matches[0]);
      }
      return matches[0];
    };
    if (record.nextText) {
      const anchor = matchByText(record.nextText);
      if (anchor) {
        return { anchor, position: 'before' };
      }
    }
    if (record.prevText) {
      const anchor = matchByText(record.prevText);
      if (anchor) {
        return { anchor, position: 'after' };
      }
    }
    const ghostClock = getRecordMessageClock(record);
    if (ghostClock) {
      const nowMs = Date.now();
      const ghostTimestamp = getRecordMessageTimestamp(record, ghostClock, nowMs);
      const timedLiveItems = getLiveItemTimestamps(liveItems, nowMs);
      if (timedLiveItems.length) {
        const next = timedLiveItems.find((entry) => entry.timestamp > ghostTimestamp);
        if (next) {
          return { anchor: next.item, position: 'before' };
        }
        const lastEntry = timedLiveItems[timedLiveItems.length - 1];
        if (lastEntry && lastEntry.timestamp <= ghostTimestamp) {
          return { anchor: lastEntry.item, position: 'after' };
        }
      }
    }
    const originalIndex = Number.isFinite(record.originalIndex) ? record.originalIndex : NaN;
    if (Number.isFinite(originalIndex)) {
      const indexed = liveItems
        .map((item) => ({ item, index: Number.parseInt(item.getAttribute('data-index'), 10) }))
        .filter((entry) => Number.isFinite(entry.index));
      const next = indexed.find((entry) => entry.index >= originalIndex);
      if (next) {
        return { anchor: next.item, position: 'before' };
      }
      const prev = [...indexed].reverse().find((entry) => entry.index < originalIndex);
      if (prev) {
        return { anchor: prev.item, position: 'after' };
      }
    }
    if (!liveItems.length) {
      return { anchor: null, position: 'append' };
    }
    return null;
  }

  function isGhostPositioned(item, content, target) {
    if (item.parentElement !== content) {
      return false;
    }
    if (target.position === 'append') {
      return content.lastElementChild === item;
    }
    if (!target.anchor) {
      return false;
    }
    if (target.position === 'before') {
      let node = item.nextElementSibling;
      while (node && node !== target.anchor) {
        if (!node.hasAttribute('data-yemax-deleted')) {
          return false;
        }
        node = node.nextElementSibling;
      }
      return node === target.anchor;
    }
    let node = item.previousElementSibling;
    while (node && node !== target.anchor) {
      if (!node.hasAttribute('data-yemax-deleted')) {
        return false;
      }
      node = node.previousElementSibling;
    }
    return node === target.anchor;
  }

  function injectDeletedGhost(record) {
    if (!settings.antiDelete || !record || !record.html) {
      return false;
    }
    const chatKey = getCurrentChatKey();
    if (!chatKey || record.chatKey !== chatKey) {
      return false;
    }
    const outer = document.querySelector('.history');
    const content = outer && outer.querySelector('.scrollListContent');
    if (!content) {
      return false;
    }
    const existing = content.querySelector(`.item[data-yemax-deleted-id="${CSS.escape(record.id)}"]`);
    let item = existing;
    if (!item) {
      const template = document.createElement('template');
      template.innerHTML = record.html.trim();
      item = template.content.firstElementChild;
      if (!item) {
        return false;
      }
      decorateDeletedItem(item, record);
    } else if (!item.querySelector('.yemax-deleted-mark')) {
      attachDeletedMark(item.querySelector('.messageWrapper'));
    }
    const target = findDeletedInsertTarget(content, record, item);
    if (!target) {
      return false;
    }
    const alreadyPositioned = isGhostPositioned(item, content, target);
    if (!alreadyPositioned) {
      const scroller = content.closest('.scrollable') || document.querySelector('.history .scrollable');
      const wasNearBottom = scroller ? (scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight <= 100) : false;
      if (target.position === 'append') {
        content.appendChild(item);
      } else if (target.position === 'before' && target.anchor) {
        content.insertBefore(item, target.anchor);
      } else if (target.position === 'after' && target.anchor) {
        let insertBeforeNode = target.anchor.nextSibling;
        let probe = target.anchor.nextElementSibling;
        while (probe && probe.hasAttribute('data-yemax-deleted')) {
          insertBeforeNode = probe.nextSibling;
          probe = probe.nextElementSibling;
        }
        content.insertBefore(item, insertBeforeNode);
      }
      if (wasNearBottom && scroller && item.parentElement === content) {
        scroller.scrollTop = scroller.scrollHeight;
      }
    }
    let recordChanged = false;
    if (!record.messageTime) {
      const clock = getItemMessageClock(item);
      if (clock) {
        record.messageTime = clock.label;
        recordChanged = true;
      }
    }
    if (!record.prevText || !record.nextText) {
      const prevLive = findClosestNonGhostItem(item, 'prev');
      const nextLive = findClosestNonGhostItem(item, 'next');
      if (prevLive) {
        const prevSignature = getItemMessageSignature(prevLive);
        if (prevSignature && record.prevText !== prevSignature) {
          record.prevText = prevSignature;
          recordChanged = true;
        }
      }
      if (nextLive) {
        const nextSignature = getItemMessageSignature(nextLive);
        if (nextSignature && record.nextText !== nextSignature) {
          record.nextText = nextSignature;
          recordChanged = true;
        }
      }
    }
    if (recordChanged) {
      writeDeletedMessageRecord(record).catch(() => {});
    }
    return !alreadyPositioned;
  }

  function removeDeletedGhostsExcept(chatKey) {
    document.querySelectorAll('.item[data-yemax-deleted="1"]').forEach((element) => {
      const key = element.getAttribute('data-yemax-deleted-chat') || '';
      if (key !== chatKey) {
        element.remove();
      }
    });
  }

  function removeAllDeletedGhosts() {
    document.querySelectorAll('.item[data-yemax-deleted="1"], .yemax-deleted-mark').forEach((element) => {
      element.remove();
    });
  }

  function syncDeletedGhostsForCurrentChat() {
    if (!settings.antiDelete) {
      return;
    }
    const chatKey = getCurrentChatKey();
    if (!chatKey) {
      return;
    }
    if (antiDeleteLoadedChatKey !== chatKey) {
      if (antiDeleteLoadingKey === chatKey) {
        return;
      }
      antiDeleteLoadingKey = chatKey;
      antiDeleteLoadedChatKey = chatKey;
      antiDeleteLoaded = false;
      removeDeletedGhostsExcept(chatKey);
      readDeletedMessagesForChat(chatKey)
        .then((rows) => {
          if (getCurrentChatKey() !== chatKey) {
            return;
          }
          const merged = new Map(rows.map((record) => [record.id, record]));
          antiDeleteRecords.forEach((record) => {
            if (record && record.chatKey === chatKey) {
              merged.set(record.id, record);
            }
          });
          antiDeleteRecords = [...merged.values()].sort((a, b) => (a.deletedAt || 0) - (b.deletedAt || 0));
          antiDeleteLoaded = true;
          antiDeleteRecords.forEach((record) => injectDeletedGhost(record));
        })
        .catch(() => {})
        .finally(() => {
          if (antiDeleteLoadingKey === chatKey) {
            antiDeleteLoadingKey = '';
          }
        });
      return;
    }
    if (antiDeleteLoaded) {
      for (const record of antiDeleteRecords) {
        injectDeletedGhost(record);
      }
    }
  }

  function scheduleAntiDeleteSync() {
    if (antiDeleteSyncTimer) {
      return;
    }
    antiDeleteSyncTimer = window.setTimeout(() => {
      antiDeleteSyncTimer = 0;
      syncDeletedGhostsForCurrentChat();
    }, 140);
  }

  function captureDeletedNode(node, mutation, chatKey) {
    const target = mutation.target instanceof Element ? mutation.target : null;
    const targetItem = target ? target.closest('.item') : null;
    let prevItem = findAdjacentItem(mutation.previousSibling, 'prev');
    let nextItem = findAdjacentItem(mutation.nextSibling, 'next');
    if ((!prevItem || !nextItem) && targetItem && targetItem.isConnected) {
      const fallbackPrev = findAdjacentItem(targetItem.previousSibling, 'prev');
      const fallbackNext = findAdjacentItem(targetItem.nextSibling, 'next');
      prevItem = prevItem || fallbackPrev;
      nextItem = nextItem || fallbackNext;
    }
    const indexSource = node.getAttribute('data-index')
      ?? (targetItem && targetItem.hasAttribute('data-index') ? targetItem.getAttribute('data-index') : null);
    const clone = node.cloneNode(true);
    stripDeletedItemExtras(clone);
    clone.removeAttribute('data-yemax-deleted');
    clone.removeAttribute('data-yemax-deleted-id');
    clone.removeAttribute('data-yemax-deleted-chat');
    clone.removeAttribute('data-yemax-deleted-index');
    clone.classList.remove('yemax-deleted-item');
    const html = clone.outerHTML;
    if (!html || html.length > DELETED_MESSAGE_MAX_HTML_LENGTH) {
      return null;
    }
    const originalIndex = indexSource !== null ? Number.parseInt(indexSource, 10) : NaN;
    const messageClock = getItemMessageClock(node);
    return {
      id: `dm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
      chatKey,
      html,
      originalIndex: Number.isFinite(originalIndex) ? originalIndex : null,
      prevText: prevItem ? getItemMessageSignature(prevItem) : '',
      nextText: nextItem ? getItemMessageSignature(nextItem) : '',
      messageTime: messageClock ? messageClock.label : '',
      deletedAt: Date.now()
    };
  }

  function handleAntiDeleteMutations(mutations) {
    if (!settings.antiDelete) {
      return;
    }
    if (Date.now() - antiDeleteLastScrollAt < 180) {
      return;
    }
    const chatKey = getCurrentChatKey();
    if (!chatKey) {
      return;
    }
    if (antiDeleteObservedChatKey !== chatKey) {
      antiDeleteObservedChatKey = chatKey;
      scheduleAntiDeleteSync();
      return;
    }
    const candidates = [];
    for (const mutation of mutations) {
      if (!mutation.removedNodes || !mutation.removedNodes.length) {
        continue;
      }
      const target = mutation.target;
      if (!(target instanceof Element) || !target.isConnected || !target.closest('.history')) {
        continue;
      }
      for (const node of mutation.removedNodes) {
        if (!(node instanceof Element)) {
          continue;
        }
        if (node.hasAttribute('data-yemax-deleted') || node.querySelector('.yemax-deleted-mark')) {
          continue;
        }
        let itemNode = null;
        let wrapper = null;
        if (node.classList.contains('item')) {
          itemNode = node;
          wrapper = node.querySelector('.messageWrapper');
        } else if (node.classList.contains('messageWrapper')) {
          wrapper = node;
          itemNode = document.createElement('div');
          itemNode.className = 'item';
          const block = document.createElement('div');
          block.className = 'block';
          block.setAttribute('role', 'listitem');
          block.appendChild(node);
          itemNode.appendChild(block);
        } else if (node.querySelector('.messageWrapper')) {
          wrapper = node.querySelector('.messageWrapper');
          if (node.classList.contains('item')) {
            itemNode = node;
          } else {
            itemNode = document.createElement('div');
            itemNode.className = 'item';
            itemNode.appendChild(node);
          }
        }
        if (!wrapper || !itemNode) {
          continue;
        }
        const bubble = wrapper.querySelector('.bubble');
        if (!bubble) {
          continue;
        }
        const hasText = normalizeLabel(wrapper.textContent).length > 0;
        const hasVisual = bubble.querySelector('img, video, audio, canvas, svg, .sticker, .attach, .file, .voice, .poll');
        if (!hasText && !hasVisual) {
          continue;
        }
        candidates.push({ node: itemNode, mutation });
      }
    }
    if (!candidates.length || candidates.length > 10) {
      return;
    }
    const seen = new Set();
    let changed = false;
    for (const { node, mutation } of candidates) {
      if (seen.has(node)) {
        continue;
      }
      seen.add(node);
      const record = captureDeletedNode(node, mutation, chatKey);
      if (!record) {
        continue;
      }
      if (antiDeleteLoadedChatKey === chatKey && !antiDeleteRecords.some((item) => item.id === record.id)) {
        antiDeleteRecords.push(record);
      }
      injectDeletedGhost(record);
      writeDeletedMessageRecord(record).then(() => updateDeletedCount()).catch(() => {});
      changed = true;
    }
    if (changed) {
      scheduleAntiDeleteSync();
      updateDeletedCount();
    }
  }

  function onAntiDeleteScroll() {
    antiDeleteLastScrollAt = Date.now();
  }

  function startAntiDeleteObserver() {
    if (!antiDeleteObserver && document.documentElement) {
      antiDeleteObserver = new MutationObserver((mutations) => {
        handleAntiDeleteMutations(mutations);
        scheduleAntiDeleteSync();
      });
      antiDeleteObserver.observe(document.documentElement, { childList: true, subtree: true });
    }
    if (!antiDeleteScrollBound) {
      antiDeleteScrollBound = true;
      document.addEventListener('scroll', onAntiDeleteScroll, true);
      window.addEventListener('popstate', scheduleAntiDeleteSync);
      window.addEventListener('hashchange', scheduleAntiDeleteSync);
    }
    if (!antiDeleteEnsureInterval) {
      antiDeleteEnsureInterval = window.setInterval(() => {
        if (settings.antiDelete && !document.hidden) {
          syncDeletedGhostsForCurrentChat();
        }
      }, 1200);
    }
    scheduleAntiDeleteSync();
  }

  function stopAntiDeleteObserver() {
    if (antiDeleteObserver) {
      antiDeleteObserver.disconnect();
      antiDeleteObserver = null;
    }
    if (antiDeleteEnsureInterval) {
      window.clearInterval(antiDeleteEnsureInterval);
      antiDeleteEnsureInterval = 0;
    }
    if (antiDeleteSyncTimer) {
      window.clearTimeout(antiDeleteSyncTimer);
      antiDeleteSyncTimer = 0;
    }
  }

  function applyAntiDeleteControl() {
    if (settings.antiDelete) {
      startAntiDeleteObserver();
    } else {
      stopAntiDeleteObserver();
      removeAllDeletedGhosts();
      antiDeleteLoaded = false;
      antiDeleteLoadedChatKey = '';
      antiDeleteLoadingKey = '';
      antiDeleteRecords = [];
    }
  }

  function syncDeletedControls() {
    if (!panelShadow) {
      return;
    }
    const opacity = normalizeDeletedOpacity(settings.deletedOpacity);
    const percent = Math.round(opacity * 100);
    const slider = panelShadow.querySelector('[data-yemenyu-deleted-opacity]');
    if (slider && Number(slider.value) !== percent) {
      slider.value = String(percent);
    }
    const opacityValue = panelShadow.querySelector('[data-yemenyu-deleted-opacity-value]');
    if (opacityValue) {
      opacityValue.textContent = `${percent}%`;
    }
    const color = normalizeHexColor(settings.deletedIconColor) || DEFAULTS.deletedIconColor;
    const colorInput = panelShadow.querySelector('[data-yemenyu-deleted-color]');
    if (colorInput && colorInput.value.toLowerCase() !== color) {
      colorInput.value = color;
    }
    const colorValue = panelShadow.querySelector('[data-yemenyu-deleted-color-value]');
    if (colorValue) {
      colorValue.textContent = color;
    }
    const preview = panelShadow.querySelector('[data-yemenyu-deleted-color-preview]');
    if (preview) {
      preview.style.color = color;
    }
    const count = panelShadow.querySelector('[data-yemenyu-deleted-count]');
    if (count) {
      count.textContent = `В памяти: ${antiDeleteCount}`;
    }
    const clearButton = panelShadow.querySelector('[data-yemenyu-deleted-clear]');
    if (clearButton) {
      clearButton.disabled = antiDeleteCount === 0;
    }
  }

  async function updateDeletedCount() {
    try {
      antiDeleteCount = await countDeletedStore();
    } catch (error) {
      antiDeleteCount = 0;
    }
    syncDeletedControls();
  }

  function onDeletedOpacityInput(event) {
    const percent = clampNumber(Number(event.currentTarget.value) || 0, 0, 100);
    settings.deletedOpacity = percent / 100;
    applyTheme();
    syncDeletedControls();
    if (deletedOpacitySaveTimer) {
      window.clearTimeout(deletedOpacitySaveTimer);
    }
    deletedOpacitySaveTimer = window.setTimeout(() => {
      deletedOpacitySaveTimer = 0;
      saveSettings({ deletedOpacity: settings.deletedOpacity });
    }, 140);
  }

  function onDeletedColorInput(event) {
    const color = normalizeHexColor(event.currentTarget.value);
    if (!color) {
      return;
    }
    settings.deletedIconColor = color;
    applyTheme();
    syncDeletedControls();
    saveSettings({ deletedIconColor: color });
  }

  async function onDeletedClearClick() {
    if (panelShadow) {
      const status = panelShadow.querySelector('[data-yemenyu-deleted-status]');
      if (status) {
        status.textContent = 'Очищаю…';
      }
    }
    try {
      await clearDeletedStore();
    } catch (error) {
    }
    antiDeleteRecords = [];
    antiDeleteLoaded = true;
    antiDeleteLoadedChatKey = getCurrentChatKey();
    antiDeleteCount = 0;
    removeAllDeletedGhosts();
    syncDeletedControls();
    if (panelShadow) {
      const status = panelShadow.querySelector('[data-yemenyu-deleted-status]');
      if (status) {
        status.textContent = 'Удалённые сообщения очищены';
      }
    }
    showToast('Удалённые сообщения очищены');
    updateDeletedCount();
  }

  function createSnowParticles(width, height) {
    const count = Math.max(42, Math.min(160, Math.round((width * height) / 12000)));
    const particles = [];
    for (let i = 0; i < count; i++) {
      const p = {};
      resetSnowParticle(p, width, height, true);
      particles.push(p);
    }
    return particles;
  }

  function resetSnowParticle(p, width, height, initial) {
    p.x = Math.random() * width;
    p.y = initial ? Math.random() * height : -10 - Math.random() * 14;
    p.r = 0.8 + Math.random() * 2.1;
    p.vy = 16 + Math.random() * 30;
    p.drift = (Math.random() - 0.5) * 10;
    p.sway = 3 + Math.random() * 9;
    p.swaySpeed = 0.4 + Math.random() * 1.1;
    p.phase = Math.random() * Math.PI * 2;
    p.pulseSpeed = 0.7 + Math.random() * 1.5;
    p.life = initial ? Math.random() * 10 : 0;
    p.alpha = 0.45 + Math.random() * 0.55;
    return p;
  }

  function resizeSnowCanvas(forceReset) {
    if (!snowCanvas || !snowContext || !snowHost || !snowHost.isConnected) {
      return false;
    }
    const rect = snowHost.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    const changed = snowCanvas.width !== pixelWidth || snowCanvas.height !== pixelHeight;
    if (changed || forceReset) {
      snowCanvas.width = pixelWidth;
      snowCanvas.height = pixelHeight;
      snowCanvas.style.width = `${width}px`;
      snowCanvas.style.height = `${height}px`;
      snowContext.setTransform(dpr, 0, 0, dpr, 0, 0);
      snowParticles = createSnowParticles(width, height);
    }
    return true;
  }

  function ensureSnowLayer() {
    if (!settings.snowEffect) {
      return null;
    }
    const host = (snowHost && snowHost.isConnected ? snowHost : document.querySelector('.history'));
    if (!host) {
      return null;
    }
    if (!snowCanvas) {
      snowCanvas = document.createElement('canvas');
      snowCanvas.className = 'yemax-snow-canvas';
      snowCanvas.setAttribute('aria-hidden', 'true');
      snowCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;display:block;';
      snowContext = snowCanvas.getContext('2d');
    }
    if (snowHost !== host || snowCanvas.parentElement !== host || host.firstElementChild !== snowCanvas) {
      snowHost = host;
      host.insertBefore(snowCanvas, host.firstChild);
      resizeSnowCanvas(true);
      drawSnowFrame(performance.now(), 0);
    }
    return host;
  }

  function drawSnowFrame(now, dt) {
    if (!snowCanvas || !snowContext || !snowParticles.length) {
      return;
    }
    const width = snowCanvas.clientWidth;
    const height = snowCanvas.clientHeight;
    const ctx = snowContext;
    ctx.clearRect(0, 0, width, height);
    for (const p of snowParticles) {
      if (dt > 0) {
        p.life += dt;
        p.y += p.vy * dt;
        p.x += (p.drift + Math.sin(now * 0.001 * p.swaySpeed + p.phase) * p.sway) * dt;
        if (p.x < -8) {
          p.x = width + 8;
        } else if (p.x > width + 8) {
          p.x = -8;
        }
        if (p.y > height + 10) {
          resetSnowParticle(p, width, height, false);
          continue;
        }
      }
      if (p.y < -12 || p.y > height + 12) {
        continue;
      }
      const progress = Math.min(1, Math.max(0, (p.y + 10) / (height + 20)));
      const edgeFade = Math.min(1, progress / 0.12, (1 - progress) / 0.16);
      const pulse = 0.36 + 0.64 * (0.5 + 0.5 * Math.sin(now * 0.001 * p.pulseSpeed + p.phase));
      ctx.globalAlpha = Math.max(0, p.alpha * edgeFade * pulse);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function snowTick(now) {
    if (!settings.snowEffect) {
      snowRaf = 0;
      return;
    }
    if (!ensureSnowLayer()) {
      snowRaf = window.requestAnimationFrame(snowTick);
      return;
    }
    if (!resizeSnowCanvas(false)) {
      snowRaf = window.requestAnimationFrame(snowTick);
      return;
    }
    const dt = Math.min(0.05, snowLastTime ? (now - snowLastTime) / 1000 : 0.016);
    snowLastTime = now;
    drawSnowFrame(now, dt);
    snowRaf = window.requestAnimationFrame(snowTick);
  }

  function startSnowEffect() {
    if (!settings.snowEffect) {
      return;
    }
    ensureSnowLayer();
    if (!snowEnsureTimer) {
      snowEnsureTimer = window.setInterval(() => {
        if (settings.snowEffect) {
          ensureSnowLayer();
        }
      }, 900);
    }
    if (!snowRaf) {
      snowLastTime = 0;
      snowTick(performance.now());
    }
  }

  function stopSnowEffect() {
    if (snowRaf) {
      window.cancelAnimationFrame(snowRaf);
      snowRaf = 0;
    }
    if (snowEnsureTimer) {
      window.clearInterval(snowEnsureTimer);
      snowEnsureTimer = 0;
    }
    if (snowCanvas && snowCanvas.parentElement) {
      snowCanvas.remove();
    }
    snowCanvas = null;
    snowContext = null;
    snowHost = null;
    snowParticles = [];
    snowLastTime = 0;
  }

  function applySnowEffect() {
    if (settings.snowEffect) {
      startSnowEffect();
    } else {
      stopSnowEffect();
    }
  }

  function onWindowResize() {
    syncScreenBounds();
  }

  function onDocumentPointerDown(event) {
    if (!panelHost || !panelHost.isConnected) {
      return;
    }
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const dockButton = document.getElementById(BTN_ID);
    if (dockButton && dockButton.contains(target)) {
      return;
    }
    if (target.closest('nav.navigation')) {
      closePanel();
    }
  }

  function onPanelKeyDown(event) {
    if (!panelHost || !panelHost.isConnected) {
      return;
    }
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      if (panelShadow) {
        const support = panelShadow.querySelector('[data-yemenyu-support]');
        if (support && !support.hidden) {
          closeSupportSheet();
          return;
        }
      }
      closePanel();
      return;
    }
    if (event.key !== 'Tab' || !panelShadow) {
      return;
    }
    const support = panelShadow.querySelector('[data-yemenyu-support]');
    const searchRoot = support && !support.hidden ? support : panelShadow;
    const focusables = [...searchRoot.querySelectorAll('button, input, textarea, a[href]')].filter((element) => !element.disabled && element.getClientRects().length > 0);
    if (focusables.length === 0) {
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = panelShadow.activeElement;
    if (event.shiftKey && (active === first || !active || active === panelShadow.host)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function setProfileLookupStatus(message, isError) {
    if (!panelShadow) {
      return;
    }
    const status = panelShadow.querySelector('[data-yemenyu-id-status]');
    if (!status) {
      return;
    }
    status.textContent = message || '';
    if (isError) {
      status.setAttribute('data-error', '1');
    } else {
      status.removeAttribute('data-error');
    }
  }

  function setProfileLookupBusy(busy) {
    if (!panelShadow) {
      return;
    }
    const input = panelShadow.querySelector('[data-yemenyu-id-input]');
    const button = panelShadow.querySelector('.profile-id-button');
    if (input) {
      input.readOnly = busy;
      if (busy) {
        input.setAttribute('aria-busy', 'true');
      } else {
        input.removeAttribute('aria-busy');
      }
    }
    if (button) {
      button.disabled = busy;
    }
  }

  function resetProfileLookup(message) {
    profileLookupPending = false;
    if (profileLookupTimer) {
      window.clearTimeout(profileLookupTimer);
      profileLookupTimer = 0;
    }
    setProfileLookupBusy(false);
    setProfileLookupStatus(message || '', !!message);
  }

  function openProfileById(rawValue) {
    if (profileLookupPending || !panelShadow) {
      return;
    }
    const input = panelShadow.querySelector('[data-yemenyu-id-input]');
    const value = String(rawValue !== undefined ? rawValue : (input ? input.value : '')).trim();
    if (!value) {
      setProfileLookupStatus('Введите ID пользователя', true);
      if (input) {
        input.focus({ preventScroll: true });
      }
      return;
    }
    if (!/^\d{1,20}$/.test(value)) {
      setProfileLookupStatus('ID должен состоять из цифр', true);
      if (input) {
        input.focus({ preventScroll: true });
      }
      return;
    }
    profileLookupPending = true;
    profileLookupRequestId += 1;
    const requestId = String(profileLookupRequestId);
    if (input) {
      input.value = value;
    }
    setProfileLookupBusy(true);
    setProfileLookupStatus('Открываю профиль…', false);
    document.dispatchEvent(new CustomEvent('yemenyu:open-profile', {
      detail: JSON.stringify({ userId: value, requestId })
    }));
    profileLookupTimer = window.setTimeout(() => {
      if (profileLookupPending && String(profileLookupRequestId) === requestId) {
        resetProfileLookup('Не удалось открыть профиль');
      }
    }, 10000);
  }

  function onProfileLookupResult(event) {
    let data = null;
    try {
      data = JSON.parse(String((event && event.detail) || ''));
    } catch (error) {
      return;
    }
    if (!data || String(data.requestId) !== String(profileLookupRequestId)) {
      return;
    }
    if (data.ok) {
      profileLookupPending = false;
      if (profileLookupTimer) {
        window.clearTimeout(profileLookupTimer);
        profileLookupTimer = 0;
      }
      if (panelHost) {
        closePanel();
      }
      return;
    }
    resetProfileLookup(data.error || 'Не удалось открыть профиль');
  }

  function closePanel() {
    if (!panelHost) {
      return;
    }
    profileLookupPending = false;
    if (profileLookupTimer) {
      window.clearTimeout(profileLookupTimer);
      profileLookupTimer = 0;
    }
    document.removeEventListener('keydown', onPanelKeyDown, true);
    document.removeEventListener('pointerdown', onDocumentPointerDown, true);
    window.removeEventListener('resize', onWindowResize);
    panelHost.remove();
    panelHost = null;
    panelShadow = null;
    const dockButton = document.getElementById(BTN_ID);
    if (dockButton) {
      dockButton.classList.remove('button--active');
      if (panelReturnFocus === dockButton || panelReturnFocus === null) {
        dockButton.focus({ preventScroll: true });
      }
    }
    panelReturnFocus = null;
  }

  function openPanel(triggerButton) {
    if (panelHost && panelHost.isConnected) {
      syncScreenBounds();
      syncPanelInputs();
      return;
    }
    panelReturnFocus = triggerButton || document.getElementById(BTN_ID);
    panelHost = document.createElement('div');
    panelHost.id = PANEL_ID;
    panelHost.style.cssText = 'all: initial; position: fixed; inset: 0; z-index: 2147483000; pointer-events: none;';
    panelShadow = panelHost.attachShadow({ mode: 'open' });
    panelShadow.innerHTML = `<style>${panelStyles()}</style>${panelMarkup()}`;
    hydrateSupporterImages(panelShadow);
    syncScreenBounds();
    (document.body || document.documentElement).appendChild(panelHost);
    syncPanelInputs();
    syncUaControls(true);
    syncAccentControls();
    syncFontControls(true);
    updateDeletedCount();

    const closeButton = panelShadow.querySelector('[data-yemenyu-close]');
    closeButton.addEventListener('click', closePanel);
    panelShadow.querySelectorAll('input[data-setting]').forEach((input) => {
      input.addEventListener('change', () => {
        setSetting(input.dataset.setting, input.checked);
      });
    });
    panelShadow.querySelectorAll('input[data-ua-preset]').forEach((input) => {
      input.addEventListener('change', onUaPresetChange);
    });
    panelShadow.querySelectorAll('input[data-font-mode]').forEach((input) => {
      input.addEventListener('change', onFontModeChange);
    });
    const customAccentToggle = panelShadow.querySelector('[data-yemenyu-custom-accent-toggle]');
    if (customAccentToggle) {
      customAccentToggle.addEventListener('change', onCustomAccentToggleChange);
    }
    const accentHexInput = panelShadow.querySelector('[data-yemenyu-accent-hex]');
    if (accentHexInput) {
      accentHexInput.addEventListener('change', onAccentHexChange);
      accentHexInput.addEventListener('blur', onAccentHexChange);
      accentHexInput.addEventListener('keydown', onAccentHexKeydown);
    }
    const accentSat = panelShadow.querySelector('[data-yemenyu-accent-sat]');
    if (accentSat) {
      accentSat.addEventListener('pointerdown', (event) => startAccentDrag('sat', event));
      accentSat.addEventListener('keydown', (event) => onAccentSliderKeydown('sat', event));
    }
    const accentHue = panelShadow.querySelector('[data-yemenyu-accent-hue]');
    if (accentHue) {
      accentHue.addEventListener('pointerdown', (event) => startAccentDrag('hue', event));
      accentHue.addEventListener('keydown', (event) => onAccentSliderKeydown('hue', event));
    }
    panelShadow.querySelectorAll('[data-accent-swatch]').forEach((button) => {
      button.addEventListener('click', onAccentSwatchClick);
    });
    const fontCustomToggle = panelShadow.querySelector('[data-yemenyu-font-custom-toggle]');
    if (fontCustomToggle) {
      fontCustomToggle.addEventListener('click', onFontCustomToggle);
    }
    const fontCustomInput = panelShadow.querySelector('[data-yemenyu-font-input]');
    if (fontCustomInput) {
      fontCustomInput.addEventListener('input', onFontCustomInput);
    }
    const fontFileInput = panelShadow.querySelector('[data-yemenyu-font-file]');
    if (fontFileInput) {
      fontFileInput.addEventListener('change', onFontFileChange);
    }
    const fontFileRemove = panelShadow.querySelector('[data-yemenyu-font-file-remove]');
    if (fontFileRemove) {
      fontFileRemove.addEventListener('click', onFontFileRemove);
    }
    const deletedOpacityInput = panelShadow.querySelector('[data-yemenyu-deleted-opacity]');
    if (deletedOpacityInput) {
      deletedOpacityInput.addEventListener('input', onDeletedOpacityInput);
      deletedOpacityInput.addEventListener('change', onDeletedOpacityInput);
    }
    const deletedColorInput = panelShadow.querySelector('[data-yemenyu-deleted-color]');
    if (deletedColorInput) {
      deletedColorInput.addEventListener('input', onDeletedColorInput);
      deletedColorInput.addEventListener('change', onDeletedColorInput);
    }
    const deletedClearButton = panelShadow.querySelector('[data-yemenyu-deleted-clear]');
    if (deletedClearButton) {
      deletedClearButton.addEventListener('click', onDeletedClearClick);
    }
    const profileIdForm = panelShadow.querySelector('[data-yemenyu-id-form]');
    if (profileIdForm) {
      const profileIdInput = profileIdForm.querySelector('[data-yemenyu-id-input]');
      profileIdForm.addEventListener('submit', (event) => {
        event.preventDefault();
        openProfileById(profileIdInput ? profileIdInput.value : '');
      });
      if (profileIdInput) {
        profileIdInput.addEventListener('input', () => {
          if (!profileLookupPending) {
            setProfileLookupStatus('', false);
          }
        });
      }
    }
    const textarea = panelShadow.querySelector('[data-yemenyu-ua-input]');
    if (textarea) {
      textarea.addEventListener('input', onUaCustomInput);
      textarea.addEventListener('blur', onUaCustomBlur);
    }
    const updateCheckButton = panelShadow.querySelector('[data-yemenyu-update-check]');
    if (updateCheckButton) {
      updateCheckButton.addEventListener('click', () => requestUpdateState(true));
    }
    const updateInstallButton = panelShadow.querySelector('[data-yemenyu-update-install]');
    if (updateInstallButton) {
      updateInstallButton.addEventListener('click', onUpdateInstallClick);
    }
    const updateNotesButton = panelShadow.querySelector('[data-yemenyu-update-notes]');
    if (updateNotesButton) {
      updateNotesButton.addEventListener('click', onUpdateNotesClick);
    }
    const supportOpenButton = panelShadow.querySelector('[data-yemenyu-support-open]');
    if (supportOpenButton) {
      supportOpenButton.addEventListener('click', openSupportSheet);
    }
    panelShadow.querySelectorAll('[data-yemenyu-support-close]').forEach((element) => {
      element.addEventListener('click', closeSupportSheet);
    });
    const supportCopyButton = panelShadow.querySelector('[data-yemenyu-support-copy]');
    if (supportCopyButton) {
      supportCopyButton.addEventListener('click', onSupportCopyClick);
    }
    const supportPayButton = panelShadow.querySelector('[data-yemenyu-support-pay]');
    if (supportPayButton) {
      supportPayButton.addEventListener('click', () => openExternal(PAY_URL));
    }
    document.addEventListener('keydown', onPanelKeyDown, true);
    document.addEventListener('pointerdown', onDocumentPointerDown, true);
    window.addEventListener('resize', onWindowResize);

    const activeDockButton = document.getElementById(BTN_ID);
    if (activeDockButton) {
      activeDockButton.classList.add('button--active');
    }
    const firstInput = panelShadow.querySelector('input[data-setting]');
    if (firstInput) {
      firstInput.focus({ preventScroll: true });
    }

    try {
      chrome.storage.sync.get(DEFAULTS, (result) => {
        if (!result) {
          return;
        }
        applySettingsObject(result);
        applyAll();
        syncPanelInputs();
        syncCustomFontWithSettings();
      });
    } catch (error) {
    }
    loadUpdateState();
  }

  function togglePanel(triggerButton) {
    if (panelHost && panelHost.isConnected) {
      closePanel();
    } else {
      openPanel(triggerButton);
    }
  }

  function loadSettings() {
    try {
      chrome.storage.sync.get(DEFAULTS, (result) => {
        if (result) {
          applySettingsObject(result);
        }
        applyAll();
        syncPanelInputs();
        syncCustomFontWithSettings();
      });
    } catch (error) {
      applyAll();
      syncCustomFontWithSettings();
    }
  }

  try {
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'sync') {
        const relevant = changes.antiAnalytics || changes.noAds || changes.hideSferumFolder || changes.userAgentPreset || changes.userAgentCustom || changes.customAccent || changes.accentColor || changes.fontMode || changes.fontCustom || changes.fontFile || changes.snowEffect || changes.antiDelete || changes.deletedOpacity || changes.deletedIconColor;
        if (!relevant) {
          return;
        }
        const next = {
          antiAnalytics: changes.antiAnalytics ? changes.antiAnalytics.newValue : settings.antiAnalytics,
          noAds: changes.noAds ? changes.noAds.newValue : settings.noAds,
          hideSferumFolder: changes.hideSferumFolder ? changes.hideSferumFolder.newValue : settings.hideSferumFolder,
          userAgentPreset: changes.userAgentPreset ? changes.userAgentPreset.newValue : settings.userAgentPreset,
          userAgentCustom: changes.userAgentCustom ? changes.userAgentCustom.newValue : settings.userAgentCustom,
          customAccent: changes.customAccent ? changes.customAccent.newValue : settings.customAccent,
          accentColor: changes.accentColor ? changes.accentColor.newValue : settings.accentColor,
          fontMode: changes.fontMode ? changes.fontMode.newValue : settings.fontMode,
          fontCustom: changes.fontCustom ? changes.fontCustom.newValue : settings.fontCustom,
          fontFile: changes.fontFile ? changes.fontFile.newValue : settings.fontFile,
          snowEffect: changes.snowEffect ? changes.snowEffect.newValue : settings.snowEffect,
          antiDelete: changes.antiDelete ? changes.antiDelete.newValue : settings.antiDelete,
          deletedOpacity: changes.deletedOpacity ? changes.deletedOpacity.newValue : settings.deletedOpacity,
          deletedIconColor: changes.deletedIconColor ? changes.deletedIconColor.newValue : settings.deletedIconColor
        };
        applySettingsObject(next);
        applyAll();
        syncPanelInputs();
        syncCustomFontWithSettings();
        return;
      }
      if (areaName === 'local' && changes[UPDATE_STORAGE_KEY]) {
        updateState = changes[UPDATE_STORAGE_KEY].newValue || null;
        renderUpdateUi();
      }
    });
  } catch (error) {
  }

  document.addEventListener('yemenyu:open-profile-result', onProfileLookupResult);
  startDockObserver();
  loadSettings();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      ensureDockButton();
      applyAll();
      startBadgeSystem();
    }, { once: true });
  } else {
    ensureDockButton();
    applyAll();
    startBadgeSystem();
  }
})();
