import React, { useState } from 'react';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { 
  UserIcon, TicketIcon, DocumentTextIcon, ShieldCheckIcon, PlusIcon, CheckIcon, XMarkIcon
} from '@heroicons/react/24/outline';

function App()
