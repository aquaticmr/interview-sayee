// app/components/layout/Navbar.jsx

'use client'

import { useState, Fragment } from 'react'
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
  Transition,
} from '@headlessui/react'
import {
  Bars3Icon,
  XMarkIcon,
  ChatBubbleLeftRightIcon,
  VideoCameraIcon,
  QuestionMarkCircleIcon,
  PencilSquareIcon,
  CalendarIcon,
  UserPlusIcon,
} from '@heroicons/react/24/outline'
import { ChevronDownIcon } from '@heroicons/react/20/solid'
import { Link as ScrollLink } from 'react-scroll'; // Use a different alias to avoid conflict

const productsData = [
  { name: 'Schedule an Interview', description: 'Schedule an official screening for a candidate', href: '/hr/schedule', icon: CalendarIcon },
  { name: 'AI Interview Practice', description: 'Practice your interviewing skills with our AI', href: '/interview/practice', icon: VideoCameraIcon },
  { name: 'Top Interview Questions', description: 'Review key questions for your role', href: '/interview-questions', icon: ChatBubbleLeftRightIcon },
  { name: 'Resume Screening', description: 'Get the Score of your resume', href: '/resume-screening', icon: PencilSquareIcon },
]

const callsToActionData = [
  { name: 'Quizzes', href: '/tests', icon: QuestionMarkCircleIcon },
  { name: 'Join Us', href: '/contact', icon: UserPlusIcon },
]

const products = productsData;
const callsToAction = callsToActionData;

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const lavenderColor = 'bg-white';
  const lavenderHoverColor = 'hover:bg-purple-100';

  return (
    <header className={`sticky top-0 z-50 ${lavenderColor} shadow-sm transition-colors duration-300`}>
      <nav aria-label="Global" className="mx-auto max-w-7xl flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex lg:flex-1">
          <a href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">Quantix AI</span>
            <img alt="Logo" src="/logo.jpg" className="h-10 w-auto" />
          </a>
        </div>
        <div className="flex lg:hidden">
          <button type="button" onClick={() => setMobileMenuOpen(true)} className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700">
            <span className="sr-only">Open menu</span>
            <Bars3Icon className="size-6" />
          </button>
        </div>

        <PopoverGroup className="hidden lg:flex lg:gap-x-12">
          <Popover className="relative">
            {({ open }) => (
              <>
                <PopoverButton className="flex items-center gap-x-1 text-sm font-semibold leading-6 text-gray-900 focus:outline-none">
                  Product
                  <ChevronDownIcon className={`size-5 text-gray-400 transition-transform ${open ? 'rotate-180' : ''}`} />
                </PopoverButton>

                {/* --- FIX #1: REMOVED as={Fragment} --- */}
                <Transition
                  enter="transition ease-out duration-200"
                  enterFrom="opacity-0 translate-y-1"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition ease-in duration-150"
                  leaveFrom="opacity-100 translate-y-0"
                  leaveTo="opacity-0 translate-y-1"
                >
                  <PopoverPanel className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5">
                    <div className="p-4">
                      {products.map((item) => (
                        <a key={item.name} href={item.href} className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm leading-6 hover:bg-gray-50">
                          <div className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                            <item.icon className="size-6 text-gray-600 group-hover:text-indigo-600" aria-hidden="true" />
                          </div>
                          <div className="flex-auto">
                            <span className="block font-semibold text-gray-900">{item.name}</span>
                            <p className="mt-1 text-gray-600">{item.description}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                    <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                      {callsToAction.map((item) => (
                        <a key={item.name} href={item.href} className="flex items-center justify-center gap-x-2.5 p-3 text-sm font-semibold leading-6 text-gray-900 hover:bg-gray-100">
                          <item.icon className="size-5 flex-none text-gray-400" aria-hidden="true" />
                          {item.name}
                        </a>
                      ))}
                    </div>
                  </PopoverPanel>
                </Transition>
              </>
            )}
          </Popover>

          {['Pricing', 'About', 'FAQ'].map((label) => (
            <ScrollLink
              key={label}
              to={label.toLowerCase()} // Assuming you have elements with these IDs
              smooth={true}
              offset={-80}
              duration={500}
              className="text-sm font-semibold leading-6 text-gray-900 hover:text-indigo-600 cursor-pointer"
            >
              {label}
            </ScrollLink>
          ))}
        </PopoverGroup>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a href="/auth/login" className="text-sm font-semibold leading-6 text-gray-900">
            Log in <span aria-hidden="true">→</span>
          </a>
        </div>
      </nav>

      {/* --- FIX #2: Changed Dialog to Transition and wrapped DialogPanel --- */}
      <Transition appear show={mobileMenuOpen} as={Fragment}>
        <Dialog as="div" className="lg:hidden" onClose={setMobileMenuOpen}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 z-10 bg-black/30" />
          </Transition.Child>
          
          <div className="fixed inset-0 z-20 flex justify-end">
              <Transition.Child
                as={Fragment}
                enter="transition ease-in-out duration-300 transform"
                enterFrom="translate-x-full"
                enterTo="translate-x-0"
                leave="transition ease-in-out duration-300 transform"
                leaveFrom="translate-x-0"
                leaveTo="translate-x-full"
              >
                <DialogPanel className="w-full max-w-sm bg-white p-6">
                  <div className="flex items-center justify-between">
                    <a href="#" className="-m-1.5 p-1.5">
                      <span className="sr-only">Quantix AI</span>
                      <img className="h-8 w-auto" src="/logo.jpg" alt="Logo" />
                    </a>
                    <button type="button" className="-m-2.5 rounded-md p-2.5 text-gray-700" onClick={() => setMobileMenuOpen(false)}>
                      <span className="sr-only">Close menu</span>
                      <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="mt-6 flow-root">
                    <div className="-my-6 divide-y divide-gray-500/10">
                      <div className="space-y-2 py-6">
                        <Disclosure as="div" className="-mx-3">
                          {({ open }) => (
                            <>
                              <DisclosureButton className="flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                                Product
                                <ChevronDownIcon className={`h-5 w-5 flex-none ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                              </DisclosureButton>
                              <DisclosurePanel className="mt-2 space-y-1">
                                {[...products, ...callsToAction].map((item) => (
                                  <a key={item.name} href={item.href} className="block rounded-lg py-2 pl-6 pr-3 text-sm font-semibold leading-7 text-gray-700 hover:bg-gray-50">
                                    {item.name}
                                  </a>
                                ))}
                              </DisclosurePanel>
                            </>
                          )}
                        </Disclosure>
                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">Pricing</a>
                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">About</a>
                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">FAQ</a>
                      </div>
                      <div className="py-6">
                        <a href="#" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">Log in</a>
                      </div>
                    </div>
                  </div>
                </DialogPanel>
              </Transition.Child>
          </div>
        </Dialog>
      </Transition>
    </header>
  )
}