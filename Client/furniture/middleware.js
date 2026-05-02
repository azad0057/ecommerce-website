  import { NextResponse } from 'next/server';

  export function middleware(request) {

       if( ! request.Cookies.get('USER') ){
       
            return NextResponse.redirect(new URL('/login', request.url));
       }

       else{
            if (request.nextUrl.pathname.startsWith('/login')) {
                 return NextResponse.redirect(new URL('/my-dashboard', request.url));
            } 
       }
     
      
      return NextResponse.next();
    }

     export const config = {
      matcher: ['/my-dashboard'], // Apply middleware to /dashboard and /admin routes
    };