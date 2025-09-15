'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { User, Mail, Phone, Calendar, Building, Users, X } from 'lucide-react';

interface UserDetailsModalProps {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    phone?: string;
    bio?: string;
    createdAt?: string;
    lastLoginAt?: string | null;
    department?: { id: string; name: string; code: string } | null;
    supervisor?: { id: string; name: string; email: string; role: string } | null;
    departmentRoles?: any[];
  } | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function UserDetailsModal({
  user,
  isOpen,
  onClose
}: UserDetailsModalProps) {
  if (!isOpen || !user) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <Card className="border-0 shadow-lg">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl flex items-center gap-2">
                <User className="h-5 w-5" />
                User Details
              </CardTitle>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="pt-6 space-y-6">
            {/* User Header */}
            <div className="text-center border-b pb-4">
              <h2 className="text-2xl font-bold">{user.name}</h2>
              <p className="text-lg text-muted-foreground">{user.role}</p>
              <div className="flex items-center justify-center gap-2 mt-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{user.email}</span>
              </div>
            </div>

            {/* Contact Information */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Personal Information
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Name:</span>
                    <span className="font-medium">{user.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Role:</span>
                    <span className={`px-2 py-1 text-xs rounded ${
                      user.role === 'HOD' ? 'bg-purple-100 text-purple-800' :
                      user.role === 'PROFESSOR' ? 'bg-blue-100 text-blue-800' :
                      user.role === 'COORDINATOR' ? 'bg-green-100 text-green-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                  {user.phone && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Phone:</span>
                      <span className="font-medium">{user.phone}</span>
                    </div>
                  )}
                  {user.createdAt && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Joined:</span>
                      <span className="font-medium">{new Date(user.createdAt).toLocaleDateString()}</span>
                    </div>
                  )}
                  {user.lastLoginAt && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Last Login:</span>
                      <span className="font-medium">{new Date(user.lastLoginAt).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>
              </Card>

              <Card className="p-4">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <Building className="h-4 w-4" />
                  Organization
                </h3>
                <div className="space-y-2 text-sm">
                  {user.department && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Department:</span>
                      <span className="font-medium">{user.department.name} ({user.department.code})</span>
                    </div>
                  )}
                  {user.supervisor && (
                    <div>
                      <span className="text-muted-foreground">Supervisor:</span>
                      <div className="mt-1 p-2 bg-gray-50 rounded">
                        <div className="font-medium">{user.supervisor.name}</div>
                        <div className="text-xs text-muted-foreground">{user.supervisor.email}</div>
                        <div className="text-xs">
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded">{user.supervisor.role}</span>
                        </div>
                      </div>
                    </div>
                  )}
                  {user.departmentRoles && user.departmentRoles.length > 0 && (
                    <div>
                      <span className="text-muted-foreground">Additional Roles:</span>
                      <div className="mt-1">
                        <span className="px-2 py-1 text-xs rounded bg-orange-100 text-orange-800">
                          Multi-Department ({user.departmentRoles.length})
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </div>

            {/* Bio */}
            {user.bio && (
              <Card className="p-4">
                <h3 className="font-semibold mb-3">About</h3>
                <p className="text-sm text-muted-foreground">{user.bio}</p>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 pt-4 border-t">
              <Button variant="outline" onClick={onClose}>
                Close
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}