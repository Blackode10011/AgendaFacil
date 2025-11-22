
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Landmark, LogOut, User as UserIcon, Settings, Newspaper, CalendarPlus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAuth, useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { getAuth, signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { doc } from 'firebase/firestore';

export function SiteHeader() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, `users/${user.uid}`);
  }, [user, firestore]);

  const { data: userData } = useDoc(userDocRef);

  const handleSignOut = async () => {
    if (auth) {
      await signOut(auth);
      router.push('/');
    }
  };

  const getInitials = (name?: string | null) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const isAdmin = userData?.isAdmin === true;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 hidden md:flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Landmark className="h-6 w-6 text-primary" />
            <span className="hidden font-bold sm:inline-block font-headline">
              VisitView
            </span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/"
              className="text-foreground/60 transition-colors hover:text-foreground/80"
            >
              Home
            </Link>
            {isAdmin && (
                 <Link
                 href="/admin"
                 className="text-foreground/60 transition-colors hover:text-foreground/80 font-semibold text-primary"
               >
                 Painel do Admin
               </Link>
            )}
          </nav>
        </div>

        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="pr-0">
                  <Link
                    href="/"
                    className="flex items-center"
                  >
                    <Landmark className="h-6 w-6 mr-2 text-primary" />
                    <span className="font-bold font-headline">VisitView</span>
                  </Link>
                  <div className="my-4 h-[calc(100vh-8rem)] pb-10 pl-6">
                    <div className="flex flex-col gap-4">
                      <Link href="/" className="text-foreground">Home</Link>
                      {isAdmin && <Link href="/admin" className="font-semibold text-primary">Painel do Admin</Link>}
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          
          <div className="flex items-center gap-4">
            {!isUserLoading && (
              user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                       <Avatar className="h-8 w-8">
                        <AvatarImage src={user.photoURL ?? ''} alt={user.displayName ?? 'User'} />
                        <AvatarFallback>{getInitials(user.displayName)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.displayName}</p>
                        <p className="text-xs leading-none text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {isAdmin && (
                        <>
                            <DropdownMenuLabel>Rotinas do Admin</DropdownMenuLabel>
                            <DropdownMenuItem onClick={() => router.push('/admin')}>
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Manipulação de Rotinas</span>
                            </DropdownMenuItem>
                             <DropdownMenuItem onClick={() => router.push('/admin/feed')}>
                                <Newspaper className="mr-2 h-4 w-4" />
                                <span>Gerenciar Feed</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => router.push('/admin/events')}>
                                <CalendarPlus className="mr-2 h-4 w-4" />
                                <span>Manipulação de Eventos</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                        </>
                    )}
                     <DropdownMenuItem onClick={() => router.push('/admin')}>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Configurações</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sair</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <nav className="hidden md:flex gap-2">
                    <Button asChild variant="ghost">
                        <Link href="/login">Login</Link>
                    </Button>
                    <Button asChild>
                        <Link href="/register">Registrar</Link>
                    </Button>
                </nav>
              )
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
