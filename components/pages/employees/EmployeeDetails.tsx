'use client';

// TODO: Import user data from an actual API in the edit mode

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Card from '@/components/ui/display/Card';
import PageHeader from '@/components/ui/navigation/PageHeader';
import { EmployeeForm } from './forms/EmployeeForm/EmployeeForm';
import type { Employee } from '@/interfaces/Employee';
import { EMPLOYEES } from '@/mock/Employees';

interface EmployeeDetailsProps {
  employeeId?: string;
}

export default function EmployeeDetails({ employeeId }: EmployeeDetailsProps) {
  const router = useRouter();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const isAddMode = employeeId === 'add';

  useEffect(() => {
    if (!isAddMode && employeeId) {
      // Fetch employee data for editing
      const fetchEmployee = async () => {
        setIsLoading(true);
        try {
          // TODO: Replace with actual API call
          // const response = await fetch(`/api/employees/${employeeId}`);
          // const data = await response.json();

          // Using mock data for now
          const foundEmployee = EMPLOYEES.find((emp) => emp.id === employeeId);
          setEmployee(foundEmployee || null);
        } catch (error) {
          console.error('Error fetching employee:', error);
        } finally {
          setIsLoading(false);
        }
      };

      fetchEmployee();
    } else {
      setIsLoading(false);
    }
  }, [employeeId, isAddMode]);

  const handleSubmit = async (employeeData: Omit<Employee, 'id'>) => {
    setIsSaving(true);

    try {
      if (isAddMode) {
        // Add new employee
        console.log('Adding employee:', employeeData);
        // TODO: API call to add employee
        // await fetch("/api/employees", {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify(employeeData)
        // });

        alert('Employee added successfully!');
        router.push('/employees');
      } else {
        // Update existing employee
        console.log('Updating employee:', employeeId, employeeData);
        // TODO: API call to update employee
        // await fetch(`/api/employees/${employeeId}`, {
        //   method: "PUT",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify(employeeData)
        // });

        alert('Employee updated successfully!');
        router.push('/employees');
      }
    } catch (error) {
      console.error('Error saving employee:', error);
      alert('Error saving employee. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    router.push('/employees');
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card borderColor="primary" color="white" className="p-6">
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card borderColor="primary" color="white" className="p-6">
        <PageHeader title={isAddMode ? 'Add New Employee' : 'Edit Employee'} />

        <div className="mt-8">
          <EmployeeForm
            initialData={employee || undefined}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            isLoading={isSaving}
            submitText={isAddMode ? 'Add Employee' : 'Save Changes'}
          />
        </div>
      </Card>
    </div>
  );
}
