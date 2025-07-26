'use client';

import { Divider } from '@/components/ui/typography/Divider';
import { H4 } from '@/components/ui/typography/Heading';
import { FormRow, Label, SelectInput, TextInput } from '@/components/ui/forms';
import { FileInput } from '@/components/ui/forms';
import Button from '@/components/ui/buttons/Button';
import Image from 'next/image';
import { ReactNode, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Client from '@/interfaces/Client';
import { COUNTRIES, CLASSIFICATIONS, EVALUATIONS, PRE_COOPERATIONS, TOTAL_PROJECTS } from '@/utils/constants';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
import { useCreateClientMutation } from '@/redux/services/endPoints/clientEndPoint';
import { useRouter } from 'next/navigation';

interface ClientFormProps {
  id?: string;
}

const selectFields = [
  {
    id: 'classification',
    label: 'Classification',
    options: CLASSIFICATIONS,
  },
  {
    id: 'evaluation',
    label: 'Evaluation',
    options: EVALUATIONS,
  },
  {
    id: 'preCoop',
    label: 'Pre-Cooperation',
    options: PRE_COOPERATIONS,
  },
  {
    id: 'totalProjects',
    label: 'Total Projects',
    options: TOTAL_PROJECTS,
  },
] as const;

const validationSchema = yup.object().shape({
  image: yup.string().required('Profile picture is required'),
  firstName: yup
    .string()
    .required('First name is required')
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must not exceed 50 characters'),
  lastName: yup
    .string()
    .required('Last name is required')
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must not exceed 50 characters'),
  country: yup.string().required('Country is required'),
  identityNumber: yup
    .string()
    .required('Identity number is required')
    .matches(/^[0-9]+$/, 'Identity number must be numeric')
    .max(9, 'Identity number must be shorter than or equal 9 digits'),
  classification: yup.string().required('Classification is required'),
  evaluation: yup.string().required('Evaluation is required'),
  preCoop: yup.string().required('Pre-cooperation is required'),
  totalProjects: yup.string().required('Total projects is required'),
});

const ClientForm = ({ id }: ClientFormProps) => {
  const [isHovering, setIsHovering] = useState(false);
  const [createClient, { isLoading }] = useCreateClientMutation();
  const [errorMessage, setErrorMessage] = useState<string>('');
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    setError,
    formState: { errors, isValid },
  } = useForm<Client>({
    mode: 'onChange',
    defaultValues: {
      image: '',
      firstName: '',
      lastName: '',
      country: '',
      identityNumber: '',
      classification: '',
      evaluation: '',
      preCoop: '',
      totalProjects: '',
    },
    resolver: yupResolver(validationSchema),
  });

  /**
  // Pre-fill form with client data if available
  useEffect(() => {
    if (client) {
      Object.entries(client).forEach(([key, value]) => {
        setValue(key as keyof Client, value);
      });
    }
  }, [client, setValue]);
   */

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsHovering(true);
  };

  const handleDragLeave = () => setIsHovering(false);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsHovering(false);
    const file = e.dataTransfer.files?.[0];
    if (file) fileHandler(file);
  };

  const fileHandler = (file: File) => {
    if (!file.type.match('image.*')) {
      setError('image', { message: 'Only image files are allowed' });
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setValue('image', e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const image = watch('image');

  const uploadImage: ReactNode = (
    <div>
      <div
        className={`border border-dashed rounded-lg p-6 flex flex-row items-center justify-center cursor-pointer transition-colors ${isHovering ? 'border-blue-500 bg-blue-50' : 'border-gray-300'}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <div className="flex items-center justify-center w-10 h-10">
          <Image src="/images/arrow-up-tray.png" alt="Upload" width={24} height={24} />
        </div>
        <p className="text-xl text-gray-400 text-center">Upload Picture</p>
      </div>
    </div>
  );

  const currentImage: ReactNode = (
    <div className="relative w-24 h-24 cursor-pointer hover:opacity-90 transition-opacity">
      <Image src={image!} alt="Profile" fill className="object-cover rounded-full" />
      <div className="absolute bg-gray-200 rounded-full bottom-0 right-0 flex items-center justify-center w-10 h-10">
        <Image src="/images/arrow-up-tray.png" alt="Upload" width={24} height={24} />
      </div>
    </div>
  );

  const onSubmit = async (data: Client) => {
    setErrorMessage('');
    try {
      await createClient(data).unwrap();
      router.push('/clients');
    } catch (err: any) {
      setErrorMessage(err?.data?.message || 'Failed to create client. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <div className="flex items-center my-10">
          <H4 className="text-primary-default">General</H4>
          <Divider className="ml-2 my-4 flex-1" color="primary" />
        </div>

        <FormRow>
          <Label htmlFor="file-input" className="w-fit">
            Profile Picture
          </Label>
          <FileInput onFileChange={fileHandler}>{image ? currentImage : uploadImage}</FileInput>
        </FormRow>

        <div className="flex justify-between">
          <FormRow className="w-1/2 mr-4">
            <Label htmlFor="first-name">First Name</Label>
            <Controller
              name="firstName"
              control={control}
              render={({ field }) => (
                <TextInput
                  id="first-name"
                  type="text"
                  placeholder="Client First Name"
                  {...field}
                  error={Boolean(errors.firstName?.message)}
                />
              )}
            />
          </FormRow>
          <FormRow className="w-1/2 ml-4">
            <Label htmlFor="last-name">Last Name</Label>
            <Controller
              name="lastName"
              control={control}
              render={({ field }) => (
                <TextInput
                  id="last-name"
                  type="text"
                  placeholder="Client Last Name"
                  {...field}
                  error={Boolean(errors.lastName?.message)}
                />
              )}
            />
          </FormRow>
        </div>

        <FormRow>
          <Label htmlFor="country">Country</Label>
          <Controller
            name="country"
            control={control}
            render={({ field }) => <SelectInput id="country" options={COUNTRIES} {...field} />}
          />
        </FormRow>

        <FormRow>
          <Label htmlFor="identityNumber">No. Identity</Label>
          <Controller
            name="identityNumber"
            control={control}
            render={({ field }) => (
              <TextInput
                id="identityNumber"
                type="text"
                placeholder="Ex: 41581252"
                {...field}
                error={Boolean(errors.identityNumber?.message)}
              />
            )}
          />
        </FormRow>
      </div>

      <div>
        <div className="flex items-center my-10">
          <H4 className="text-primary-default">Details</H4>
          <Divider className="ml-2 my-4 flex-1" color="primary" />
        </div>

        {selectFields.map(({ id, label, options }) => (
          <FormRow key={id}>
            <Label htmlFor={id}>{label}</Label>
            <Controller
              name={id as keyof Client}
              control={control}
              render={({ field }) => <SelectInput id={id} options={options} {...field} />}
            />
          </FormRow>
        ))}
      </div>

      {errorMessage && <div className="text-red-500 text-xl my-4">{errorMessage}</div>}

      <div className="flex justify-end pt-20">
        <Button className="py-2 px-10" type="submit" disabled={!isValid || isLoading}>
          {isLoading ? 'Saving...' : id ? 'Save Changes' : 'Add Client'}
        </Button>
      </div>
    </form>
  );
};

export default ClientForm;
